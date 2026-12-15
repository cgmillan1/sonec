// Sonec: Stripe avisa aqui cuando un cobro se paga, queda en proceso (banco), falla o vence,
// y cuando cambia la cuenta conectada. Se verifica la firma (STRIPE_WEBHOOK_SECRET o STRIPE_CONNECT_WEBHOOK_SECRET) antes de tocar nada.
// Al pagarse, agrega el pago al proyecto una sola vez (payments.stripe_session es unico).
import { createClient } from "npm:@supabase/supabase-js@2";

const db = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!, { auth: { persistSession: false } });
const enc = new TextEncoder();

async function verify(raw: string, header: string, secret: string) {
  const parts = Object.fromEntries(header.split(",").map((x) => x.split("=") as [string, string]).filter((x) => x.length === 2 && x[0] === "t"));
  const t = parts.t;
  const sigs = header.split(",").filter((x) => x.startsWith("v1=")).map((x) => x.slice(3));
  if (!t || !sigs.length || Math.abs(Date.now() / 1000 - Number(t)) > 300) return false;
  const k = await crypto.subtle.importKey("raw", enc.encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const mac = new Uint8Array(await crypto.subtle.sign("HMAC", k, enc.encode(`${t}.${raw}`)));
  const hex = [...mac].map((b) => b.toString(16).padStart(2, "0")).join("");
  return sigs.some((s) => s.length === hex.length && [...s].reduce((a, c, i) => a | (c.charCodeAt(0) ^ hex.charCodeAt(i)), 0) === 0);
}

const today = () => new Date().toLocaleDateString("en-CA", { timeZone: "America/Denver" });

async function markPaid(sessionId: string) {
  const { data: c } = await db.from("stripe_checkouts").select("*").eq("session_id", sessionId).maybeSingle();
  if (!c || c.status === "paid") return;
  const method = c.method === "ach" ? "banco" : "tarjeta";
  const { data: pay, error } = await db.from("payments")
    .insert({ project_id: c.project_id, paid_on: today(), note: `Pago en línea (${method}) · ${c.label}`, amount: c.amount, stripe_session: sessionId, milestone_id: c.milestone_id || null, method: c.method === "ach" ? "Banco (en línea)" : "Tarjeta (en línea)" })
    .select("id").maybeSingle();
  let pid = pay?.id;
  if (error) { const { data: ex } = await db.from("payments").select("id").eq("stripe_session", sessionId).maybeSingle(); pid = ex?.id; }
  await db.from("stripe_checkouts").update({ status: "paid", paid_at: new Date().toISOString(), payment_id: pid }).eq("id", c.id);
}

Deno.serve(async (req) => {
  if (req.method !== "POST") return new Response("method", { status: 405 });
  // Two endpoints point here: one for the platform account, one for connected contractor accounts.
  const secrets = [Deno.env.get("STRIPE_WEBHOOK_SECRET"), Deno.env.get("STRIPE_CONNECT_WEBHOOK_SECRET")].filter(Boolean) as string[];
  if (!secrets.length) return new Response("not configured", { status: 503 });
  const raw = await req.text(), sig = req.headers.get("Stripe-Signature") || "";
  let ok = false;
  for (const sec of secrets) if (await verify(raw, sig, sec)) { ok = true; break; }
  if (!ok) return new Response("bad signature", { status: 400 });
  const ev = JSON.parse(raw);
  const o = ev.data?.object || {};
  try {
    switch (ev.type) {
      case "checkout.session.completed":
        if (o.payment_status === "paid") await markPaid(o.id);
        else await db.from("stripe_checkouts").update({ status: "processing" }).eq("session_id", o.id).eq("status", "open");
        break;
      case "checkout.session.async_payment_succeeded":
        await markPaid(o.id);
        break;
      case "checkout.session.async_payment_failed":
        await db.from("stripe_checkouts").update({ status: "failed" }).eq("session_id", o.id).neq("status", "paid");
        break;
      case "checkout.session.expired":
        await db.from("stripe_checkouts").update({ status: "expired" }).eq("session_id", o.id).eq("status", "open");
        break;
      case "account.updated":
        await db.from("stripe_accounts").update({ charges_enabled: !!o.charges_enabled, payouts_enabled: !!o.payouts_enabled, details_submitted: !!o.details_submitted, updated_at: new Date().toISOString() }).eq("account_id", o.id);
        break;
    }
  } catch (e) {
    console.error(e);
    return new Response("error", { status: 500 });
  }
  return new Response(JSON.stringify({ received: true }), { headers: { "Content-Type": "application/json" } });
});
