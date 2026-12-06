// Sonec: conecta la cuenta de Stripe del contratista (Victor) con la plataforma de Cristian.
// Solo un usuario con sesion. Crea la cuenta conectada una vez, devuelve el link de registro de Stripe
// y refresca el estado (cobros y depositos activos). La llave secreta vive en STRIPE_SECRET_KEY.
import { createClient } from "npm:@supabase/supabase-js@2";

const URL_ = Deno.env.get("SUPABASE_URL")!;
const db = createClient(URL_, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!, { auth: { persistSession: false } });
const SITE = Deno.env.get("SITE_URL") || "https://cgmillan1.github.io/sonec";
const cors = { "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Headers": "authorization, apikey, content-type, x-client-info", "Access-Control-Allow-Methods": "POST, OPTIONS" };
const json = (b: unknown, s = 200) => new Response(JSON.stringify(b), { status: s, headers: { ...cors, "Content-Type": "application/json" } });

async function stripe(path: string, body?: Record<string, string>, method = "POST") {
  const key = Deno.env.get("STRIPE_SECRET_KEY");
  if (!key) throw new Error("stripe_not_configured");
  const r = await fetch("https://api.stripe.com/v1/" + path, {
    method: body ? method : "GET",
    headers: { Authorization: "Bearer " + key, "Content-Type": "application/x-www-form-urlencoded", "Stripe-Version": "2025-03-31.basil" },
    body: body ? new URLSearchParams(body) : undefined,
    signal: AbortSignal.timeout(15000),
  });
  const j = await r.json();
  if (!r.ok) throw new Error(j?.error?.message || "stripe_error");
  return j;
}

async function save(owner: string, a: any) {
  await db.from("stripe_accounts").upsert({ owner, account_id: a.id, charges_enabled: !!a.charges_enabled, payouts_enabled: !!a.payouts_enabled, details_submitted: !!a.details_submitted, updated_at: new Date().toISOString() });
  return { account: a.id, charges_enabled: !!a.charges_enabled, payouts_enabled: !!a.payouts_enabled, details_submitted: !!a.details_submitted, live: !!a.livemode || !String(Deno.env.get("STRIPE_SECRET_KEY") || "").startsWith("sk_test") };
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors });
  if (req.method !== "POST") return json({ error: "method" }, 405);
  try {
    const auth = req.headers.get("Authorization") || "";
    const { data: u } = await createClient(URL_, Deno.env.get("SUPABASE_ANON_KEY")!, { global: { headers: { Authorization: auth } } }).auth.getUser();
    const uid = u?.user?.id;
    if (!uid) return json({ error: "auth" }, 401);
    const { data: st } = await db.from("settings").select("owner, company, legal_name, email").eq("owner", uid).maybeSingle();
    if (!st) return json({ error: "not_owner" }, 403);
    const { action } = await req.json().catch(() => ({ action: "status" }));
    const { data: row } = await db.from("stripe_accounts").select("account_id").eq("owner", uid).maybeSingle();

    if (action === "status") {
      if (!row) return json({ account: null });
      return json(await save(uid, await stripe("accounts/" + row.account_id)));
    }
    if (action === "onboard") {
      let id = row?.account_id;
      if (!id) {
        const a = await stripe("accounts", {
          country: "US",
          email: st.email || u!.user!.email || "",
          "controller[fees][payer]": "account",
          "controller[losses][payments]": "stripe",
          "controller[stripe_dashboard][type]": "full",
          "capabilities[card_payments][requested]": "true",
          "capabilities[transfers][requested]": "true",
          "capabilities[us_bank_account_ach_payments][requested]": "true",
          "business_profile[name]": st.legal_name || st.company || "Sonec LLC",
          "business_profile[mcc]": "1520",
          "business_profile[product_description]": "Residential remodeling and repairs in Utah",
          "metadata[sonec_owner]": uid,
        });
        id = a.id;
        await save(uid, a);
      }
      const link = await stripe("account_links", { account: id!, type: "account_onboarding", refresh_url: SITE + "/admin.html#stripe", return_url: SITE + "/admin.html#stripe-done" });
      return json({ url: link.url });
    }
    if (action === "dashboard") {
      if (!row) return json({ error: "no_account" }, 400);
      return json({ url: "https://dashboard.stripe.com/" });
    }
    return json({ error: "action" }, 400);
  } catch (e) {
    const m = String((e as Error).message || e);
    return json({ error: m === "stripe_not_configured" ? m : "stripe_error", detail: m.slice(0, 200) }, m === "stripe_not_configured" ? 503 : 502);
  }
});
