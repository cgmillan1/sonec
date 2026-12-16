// Sonec: manda notificaciones al celular (Web Push). Solo la llaman los triggers de la base de datos
// (send_push para el equipo, send_client_push para el cliente del portal) y el resumen de los lunes, con el secreto hook_secret de private_config.
// Las llaves VAPID se crean aqui la primera vez y se guardan en private_config: nadie las copia a mano.
import webpush from "npm:web-push@3.6.7";
import { createClient } from "npm:@supabase/supabase-js@2";

const db = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!, { auth: { persistSession: false } });
let cfg: { hook: string; pub: string; priv: string } | null = null;

async function config() {
  if (cfg) return cfg;
  const { data, error } = await db.from("private_config").select("key, value").in("key", ["hook_secret", "vapid_public", "vapid_private"]);
  if (error) throw error;
  const m = Object.fromEntries((data || []).map((r) => [r.key, r.value]));
  if (!m.vapid_private) {
    const k = webpush.generateVAPIDKeys();
    const { error: e2 } = await db.from("private_config").insert([{ key: "vapid_public", value: k.publicKey }, { key: "vapid_private", value: k.privateKey }]);
    if (e2) {
      const { data: again } = await db.from("private_config").select("key, value").in("key", ["vapid_public", "vapid_private"]);
      (again || []).forEach((r) => (m[r.key] = r.value));
    } else { m.vapid_public = k.publicKey; m.vapid_private = k.privateKey; }
  }
  if (!m.hook_secret || !m.vapid_private) throw new Error("missing config");
  webpush.setVapidDetails("mailto:sonecgerencia@gmail.com", m.vapid_public, m.vapid_private);
  cfg = { hook: m.hook_secret, pub: m.vapid_public, priv: m.vapid_private };
  return cfg;
}

const same = (a: string, b: string) => {
  if (!a || !b || a.length !== b.length) return false;
  let x = 0; for (let i = 0; i < a.length; i++) x |= a.charCodeAt(i) ^ b.charCodeAt(i); return x === 0;
};
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

Deno.serve(async (req) => {
  if (req.method !== "POST") return new Response("method not allowed", { status: 405 });
  let c;
  try { c = await config(); } catch (e) { console.error("config", e); return new Response("config error", { status: 500 }); }
  if (!same(req.headers.get("x-hook") ?? "", c.hook)) return new Response("forbidden", { status: 403 });

  const body = await req.json().catch(() => ({}));
  if (body.init) return Response.json({ ok: true });
  const users: string[] = (Array.isArray(body.users) ? body.users : []).filter((u: unknown) => typeof u === "string" && UUID.test(u)).slice(0, 20);
  // Clients of a project (portal proyecto.html, no login): subscriptions saved through their private token.
  const clients: string[] = (Array.isArray(body.clients) ? body.clients : []).filter((u: unknown) => typeof u === "string" && UUID.test(u)).slice(0, 5);
  if (!users.length && !clients.length) return Response.json({ sent: 0 });
  const table = clients.length ? "client_push" : "push_subscriptions";
  const { data: subs, error } = clients.length
    ? await db.from("client_push").select("id, endpoint, p256dh, auth, lang").in("project_id", clients)
    : await db.from("push_subscriptions").select("id, endpoint, p256dh, auth, lang").in("user_id", users);
  if (error) return new Response(error.message, { status: 500 });

  const url = clients.length
    ? (typeof body.url === "string" && /^proyecto\.html\?p=[A-Za-z0-9_-]{16,200}$/.test(body.url) ? body.url : "proyecto.html")
    : (typeof body.url === "string" && /^admin\.html(#[0-9a-f-]{36})?$/i.test(body.url) ? body.url : "admin.html");
  let sent = 0, removed = 0;
  await Promise.all((subs ?? []).map(async (s) => {
    const m = (s.lang === "en" ? body.en : body.es) || body.es || {};
    const payload = JSON.stringify({ title: String(m.title || "Sonec").slice(0, 80), body: String(m.body || "").slice(0, 180), url, tag: String(body.tag || "").slice(0, 60) || undefined });
    try {
      await webpush.sendNotification({ endpoint: s.endpoint, keys: { p256dh: s.p256dh, auth: s.auth } }, payload, { TTL: 86400, urgency: "high" });
      sent++;
    } catch (e) {
      const code = (e as { statusCode?: number }).statusCode;
      if (code === 404 || code === 410) { await db.from(table).delete().eq("id", s.id); removed++; }
      else console.error("push", code, (e as Error).message);
    }
  }));
  return Response.json({ sent, removed });
});
