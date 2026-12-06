// Sonec: el cliente toca "Pagar" en su portal. Con su link privado (token) calcula en el servidor
// cuanto se debe de esa etapa de pago, crea el cobro en la cuenta de Stripe del contratista
// (cobro directo) y separa la comision de la plataforma (application fee, private_config.platform_fee_pct).
// El navegador nunca manda el monto.
import { createClient } from "npm:@supabase/supabase-js@2";

const db = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!, { auth: { persistSession: false } });
const SITE = Deno.env.get("SITE_URL") || "https://cgmillan1.github.io/sonec";
const cors = { "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Headers": "authorization, apikey, content-type, x-client-info", "Access-Control-Allow-Methods": "POST, OPTIONS" };
const json = (b: unknown, s = 200) => new Response(JSON.stringify(b), { status: s, headers: { ...cors, "Content-Type": "application/json" } });
const cents = (n: number) => Math.round(n * 100);

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors });
  if (req.method !== "POST") return json({ error: "method" }, 405);
  try {
    const key = Deno.env.get("STRIPE_SECRET_KEY");
    if (!key) return json({ error: "stripe_not_configured" }, 503);
    const { tok, milestone, method, lang } = await req.json();
    if (typeof tok !== "string" || tok.length < 20 || typeof milestone !== "string" || !["ach", "card"].includes(method)) return json({ error: "bad_request" }, 400);

    const { data: p } = await db.from("projects").select("id, owner, title, client_email, client_token").eq("client_token", tok).maybeSingle();
    if (!p) return json({ error: "not_found" }, 404);
    const { data: acct } = await db.from("stripe_accounts").select("account_id, charges_enabled").eq("owner", p.owner).maybeSingle();
    if (!acct?.charges_enabled) return json({ error: "payments_off" }, 409);

    // Abuse limit: at most 8 checkout sessions per project per hour.
    const since = new Date(Date.now() - 3600e3).toISOString();
    const { count } = await db.from("stripe_checkouts").select("id", { count: "exact", head: true }).eq("project_id", p.id).gte("created_at", since);
    if ((count || 0) >= 8) return json({ error: "too_many" }, 429);

    const [{ data: ms }, { data: pays }, { data: busy }, { data: cfg }] = await Promise.all([
      db.from("milestones").select("id, label, amount, sort").eq("project_id", p.id).order("sort"),
      db.from("payments").select("amount").eq("project_id", p.id),
      db.from("stripe_checkouts").select("amount, milestone_id").eq("project_id", p.id).eq("status", "processing"),
      db.from("private_config").select("value").eq("key", "platform_fee_pct").maybeSingle(),
    ]);
    const list = ms || [];
    const i = list.findIndex((m) => m.id === milestone);
    if (i < 0) return json({ error: "not_found" }, 404);
    if ((busy || []).some((b) => b.milestone_id === milestone)) return json({ error: "processing" }, 409);
    const paid = (pays || []).reduce((a, x) => a + Number(x.amount || 0), 0) + (busy || []).reduce((a, x) => a + Number(x.amount || 0), 0);
    const dueThrough = list.slice(0, i + 1).reduce((a, m) => a + Number(m.amount || 0), 0);
    const amount = Math.min(Number(list[i].amount || 0), Math.max(0, dueThrough - paid));
    if (amount < 1) return json({ error: "nothing_due" }, 409);
    if (amount > 999999) return json({ error: "too_large" }, 400);
    const pct = Math.min(50, Math.max(0, Number(cfg?.value ?? 10)));
    const fee = cents(amount * pct / 100);

    const es = lang !== "en";
    const back = `${SITE}/proyecto.html?p=${encodeURIComponent(p.client_token)}`;
    const body: Record<string, string> = {
      mode: "payment",
      "line_items[0][quantity]": "1",
      "line_items[0][price_data][currency]": "usd",
      "line_items[0][price_data][unit_amount]": String(cents(amount)),
      "line_items[0][price_data][product_data][name]": `${p.title} · ${list[i].label}`.slice(0, 250),
      "payment_method_types[0]": method === "ach" ? "us_bank_account" : "card",
      "payment_intent_data[application_fee_amount]": String(fee),
      "payment_intent_data[description]": `${p.title} · ${list[i].label}`.slice(0, 500),
      "payment_intent_data[metadata][project_id]": p.id,
      "payment_intent_data[metadata][milestone_id]": milestone,
      "metadata[project_id]": p.id,
      "metadata[milestone_id]": milestone,
      success_url: back + "&paid=1",
      cancel_url: back + "&paid=0",
      locale: es ? "es" : "en",
    };
    if (method === "ach") body["payment_method_options[us_bank_account][verification_method]"] = "automatic";
    if (p.client_email && /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(p.client_email)) body.customer_email = p.client_email;

    const r = await fetch("https://api.stripe.com/v1/checkout/sessions", {
      method: "POST",
      headers: { Authorization: "Bearer " + key, "Stripe-Account": acct.account_id, "Content-Type": "application/x-www-form-urlencoded", "Stripe-Version": "2025-03-31.basil", "Idempotency-Key": crypto.randomUUID() },
      body: new URLSearchParams(body),
      signal: AbortSignal.timeout(15000),
    });
    const s = await r.json();
    if (!r.ok) { console.error("stripe", s?.error?.message); return json({ error: "stripe_error" }, 502); }
    const { error } = await db.from("stripe_checkouts").insert({ session_id: s.id, project_id: p.id, milestone_id: milestone, label: list[i].label, amount, fee: fee / 100, method, status: "open" });
    if (error) console.error("insert", error.message);
    return json({ url: s.url, amount });
  } catch (e) {
    console.error(e);
    return json({ error: "server" }, 500);
  }
});
