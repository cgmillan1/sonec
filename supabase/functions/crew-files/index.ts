// Sonec: photos for subcontractors (equipo.html?t=TOKEN). They have no login, only their private link,
// so this function checks the link with crew_ident() and then:
//   upload: gives a one-time signed upload URL inside <project>/crew/<crew id>/ for an assigned project
//   sign:   gives 6 hour view links, only for that person's own photos
// The photo is recorded afterwards with the crew_photo() function, which also checks the path.
import { createClient } from "npm:@supabase/supabase-js@2";

const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};
const reply = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { ...cors, "Content-Type": "application/json" } });
const admin = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!, { auth: { persistSession: false } });
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;
const MAX_UPLOADS_PER_DAY = 12; // 8 photos a day plus a few retries

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors });
  if (req.method !== "POST") return reply({ error: "method" }, 405);
  const body = await req.json().catch(() => ({}));
  const tok = typeof body.tok === "string" ? body.tok.trim() : "";
  if (tok.length < 20 || tok.length > 100) return reply({ error: "invalid" }, 400);

  const { data: me, error } = await admin.rpc("crew_ident", { tok });
  if (error) { console.error("crew_ident", error.message); return reply({ error: "server" }, 500); }
  if (!me || !me.id) return reply({ error: "invalid" }, 404);
  const jobs: string[] = me.jobs || [];

  if (body.action === "upload") {
    const pid = String(body.project || "");
    if (!UUID.test(pid) || !jobs.includes(pid)) return reply({ error: "not_assigned" }, 403);
    const folder = `${pid}/crew/${me.id}`;
    // limit uploads per day, so a link cannot be used to fill the storage
    const { data: files } = await admin.storage.from("photos").list(folder, { limit: 1000, sortBy: { column: "created_at", order: "desc" } });
    const since = Date.now() - 24 * 3600 * 1000;
    const recent = (files || []).filter((f: { created_at?: string }) => f.created_at && Date.parse(f.created_at) > since).length;
    if (recent >= MAX_UPLOADS_PER_DAY) return reply({ error: "too_many" }, 429);
    const path = `${folder}/${crypto.randomUUID()}.jpg`;
    const { data, error: upErr } = await admin.storage.from("photos").createSignedUploadUrl(path);
    if (upErr || !data) { console.error("upload url", upErr?.message); return reply({ error: "server" }, 500); }
    return reply({ path, token: data.token });
  }

  if (body.action === "sign") {
    const own = (Array.isArray(body.paths) ? body.paths : []).filter((p: unknown) =>
      typeof p === "string" && !p.includes("..") && jobs.some((j) => p.startsWith(`${j}/crew/${me.id}/`))).slice(0, 60);
    if (!own.length) return reply({ urls: {} });
    const { data } = await admin.storage.from("photos").createSignedUrls(own, 6 * 3600);
    const urls: Record<string, string> = {};
    (data || []).forEach((x: { path: string | null; signedUrl: string }) => { if (x.path && x.signedUrl) urls[x.path] = x.signedUrl; });
    return reply({ urls });
  }
  return reply({ error: "action" }, 400);
});
