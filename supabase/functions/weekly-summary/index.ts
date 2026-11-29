// Sonec: resumen de cada lunes para Victor (correo + notificacion al celular).
// Lo llama pg_cron los lunes en la manana. Manda como maximo uno cada 6 dias por cuenta,
// asi que llamarlo de mas no repite el correo. No recibe datos: lee todo con la llave de servicio.
import { createClient } from "jsr:@supabase/supabase-js@2";

const DAY = 864e5, TZ = "America/Denver";
const esc = (s: unknown) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]!));
const usd = (n: number) => (n < 0 ? "-$" : "$") + Math.abs(Math.round(n)).toLocaleString("en-US");
const num = (v: unknown) => +(v as number) || 0;
const json = (b: unknown, s = 200) => new Response(JSON.stringify(b), { status: s, headers: { "Content-Type": "application/json" } });
const APP = "https://cgmillan1.github.io/sonec/admin.html";

Deno.serve(async (req) => {
  if (req.method !== "POST") return json({ error: "method" }, 405);
  const db = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!, { auth: { persistSession: false } });
  const { data: owners } = await db.from("settings").select("owner, notify_email, company, contact_name, weekly_sent_at, weekly_email");
  const key = Deno.env.get("RESEND_API_KEY");
  const { data: hk } = await db.from("private_config").select("value").eq("key", "hook_secret").maybeSingle();
  const out: string[] = [];
  for (const s of owners || []) {
    if (s.weekly_sent_at && Date.now() - Date.parse(s.weekly_sent_at) < 6 * DAY) { out.push("recent"); continue; }
    const { data: claimed } = await db.from("settings").update({ weekly_sent_at: new Date().toISOString() }).eq("owner", s.owner)
      .or(`weekly_sent_at.is.null,weekly_sent_at.lt.${new Date(Date.now() - 6 * DAY).toISOString()}`).select("owner");
    if (!claimed?.length) { out.push("recent"); continue; }

    const { data: projects } = await db.from("projects").select("id, title, client_name, status, tax_rate, created_at").eq("owner", s.owner);
    const ids = (projects || []).map((p) => p.id);
    const get = async (t: string, sel: string) => ids.length ? ((await db.from(t).select(sel).in("project_id", ids)).data || []) as any[] : [];
    const [items, pays, exps, buds, cos, steps, docs, msgs] = await Promise.all([
      get("items", "project_id, kind, qty, price"), get("payments", "project_id, amount, paid_on"), get("expenses", "project_id, amount, spent_on, receipt"),
      get("budget", "project_id, amount"), get("change_orders", "project_id, kind, amount, status, created_at"), get("steps", "project_id, done"),
      get("documents", "project_id, kind, status, file, created_at"), get("comments", "project_id, author, seen")]);
    const { data: leads } = await db.from("leads").select("name, status, created_at, visit_at").eq("owner", s.owner).gte("created_at", new Date(Date.now() - 60 * DAY).toISOString());

    const wk = new Date(Date.now() - 7 * DAY).toISOString().slice(0, 10), nextWk = Date.now() + 7 * DAY;
    const by = (xs: any[], id: string) => xs.filter((x) => x.project_id === id);
    const sum = (xs: any[], f: (x: any) => number) => xs.reduce((a, x) => a + f(x), 0);
    const col = sum(pays.filter((p) => p.paid_on >= wk), (p) => num(p.amount)), spent = sum(exps.filter((e) => e.spent_on >= wk), (e) => num(e.amount));

    const rows = (projects || []).map((p) => {
      const it = by(items, p.id), ok = by(cos, p.id).filter((c) => c.status === "approved");
      const subM = sum(it.filter((i) => i.kind !== "lab"), (i) => num(i.qty) * num(i.price)) + sum(ok.filter((c) => c.kind !== "lab"), (c) => num(c.amount));
      const subL = sum(it.filter((i) => i.kind === "lab"), (i) => num(i.qty) * num(i.price)) + sum(ok.filter((c) => c.kind === "lab"), (c) => num(c.amount));
      const sub = subM + subL, tot = sub + subM * num(p.tax_rate) / 100, paid = sum(by(pays, p.id), (x) => num(x.amount));
      const sp = sum(by(exps, p.id), (x) => num(x.amount)), bud = sum(by(buds, p.id), (x) => num(x.amount)), st = by(steps, p.id);
      return { p, tot, paid, bal: tot - paid, profit: sub - sp, sp, bud, pct: st.length ? Math.round(st.filter((x) => x.done).length / st.length * 100) : 0 };
    });
    const active = rows.filter((r) => r.p.status !== "done");
    const toCol = sum(rows.filter((r) => r.bal > 0.5), (r) => r.bal);
    const att: string[] = [];
    rows.forEach((r) => {
      const n = esc(r.p.title || r.p.client_name || "Proyecto");
      if (r.bud > 0 && r.sp > r.bud) att.push(`${n}: se pasó del presupuesto por ${usd(r.sp - r.bud)}`);
      if (r.p.status === "done" && r.bal > 0.5) att.push(`${n}: terminado, falta cobrar ${usd(r.bal)}`);
      if (r.p.status !== "done" && r.sp > r.paid + 1) att.push(`${n}: llevas ${usd(r.sp - r.paid)} gastados más de lo cobrado`);
      const pc = by(cos, r.p.id).filter((c) => c.status === "pending").length; if (pc) att.push(`${n}: ${pc} cambio(s) esperando al cliente`);
      const us = by(docs, r.p.id).filter((d) => d.status === "sent" && !d.file && Date.now() - Date.parse(d.created_at) > 5 * DAY).length; if (us) att.push(`${n}: ${us} documento(s) sin firmar hace más de 5 días`);
      const um = by(msgs, r.p.id).filter((m) => m.author === "client" && !m.seen).length; if (um) att.push(`${n}: ${um} mensaje(s) del cliente sin leer`);
    });
    const newLeads = (leads || []).filter((l) => l.created_at >= wk).length;
    const openLeads = (leads || []).filter((l) => l.status === "new" || l.status === "contacted").length;
    const visits = (leads || []).filter((l) => l.visit_at && Date.parse(l.visit_at) > Date.now() && Date.parse(l.visit_at) < nextWk)
      .sort((a, b) => Date.parse(a.visit_at) - Date.parse(b.visit_at));
    const noRc = exps.filter((e) => e.spent_on >= wk && !e.receipt && num(e.amount) >= 50).length;
    if (noRc) att.push(`${noRc} gasto(s) de esta semana sin foto del recibo`);

    const pushBody = `Cobrado ${usd(col)} · gastado ${usd(spent)} · por cobrar ${usd(toCol)}` + (att.length ? ` · ${att.length} pendiente(s)` : "");
    if (hk?.value) {
      await fetch(`${Deno.env.get("SUPABASE_URL")}/functions/v1/notify`, { method: "POST", headers: { "Content-Type": "application/json", "x-hook": hk.value },
        body: JSON.stringify({ users: [s.owner], es: { title: "Tu semana en Sonec", body: pushBody }, en: { title: "Your week at Sonec", body: pushBody.replace("Cobrado", "Collected").replace("gastado", "spent").replace("por cobrar", "to collect").replace("pendiente(s)", "to do") }, url: "admin.html", tag: "weekly" }) }).catch(() => {});
    }
    const to = String(s.notify_email || "").trim();
    if (!key || !to || s.weekly_email === false) { out.push("push only"); continue; }

    const tile = (l: string, v: string, c = "#17171a") => `<td style="padding:10px 12px;background:#f7f1ec;border-radius:10px;width:33%"><div style="color:#666;font-size:13px">${l}</div><div style="font-size:20px;font-weight:bold;color:${c}">${v}</div></td>`;
    const when = (iso: string) => new Date(iso).toLocaleString("es-MX", { weekday: "long", day: "numeric", month: "long", hour: "numeric", minute: "2-digit", timeZone: TZ });
    const html = `<div style="font-family:Arial,sans-serif;max-width:600px;color:#17171a">
<div style="background:#0d0d0f;color:#fff;padding:18px 22px;border-radius:10px 10px 0 0"><b style="font-size:18px">Tu semana en Sonec</b><br><span style="color:#ec9259">Últimos 7 días</span></div>
<div style="border:1px solid #e3e3e6;border-top:0;padding:18px 22px;border-radius:0 0 10px 10px">
<table style="width:100%;border-spacing:8px 0;margin:0 -8px"><tr>${tile("Cobrado", usd(col))}${tile("Gastado", usd(spent))}${tile("Neto", usd(col - spent), col - spent < 0 ? "#b23a26" : "#1f7a3f")}</tr></table>
<p style="margin:14px 0 0;font-size:15px">Por cobrar en total: <b>${usd(toCol)}</b> · Ganancia esperada de proyectos activos: <b>${usd(sum(active, (r) => r.profit))}</b></p>
${att.length ? `<h3 style="margin:20px 0 6px">Necesita tu atención (${att.length})</h3><ul style="padding-left:18px;margin:0;font-size:14px;line-height:1.6">${att.slice(0, 12).map((a) => `<li>${a}</li>`).join("")}</ul>` : `<p style="color:#1f7a3f;margin-top:18px">Todo en orden esta semana.</p>`}
${active.length ? `<h3 style="margin:20px 0 6px">Proyectos activos (${active.length})</h3><table style="width:100%;border-collapse:collapse;font-size:14px">${active.map((r) => `<tr><td style="padding:8px 0;border-top:1px solid #eee"><b>${esc(r.p.title || r.p.client_name)}</b><br><span style="color:#666;font-size:13px">Avance ${r.pct}% · cobrado ${usd(r.paid)} de ${usd(r.tot)} · ganancia ${usd(r.profit)}</span></td><td style="text-align:right;border-top:1px solid #eee;white-space:nowrap">${r.bal > 0.5 ? `por cobrar<br><b>${usd(r.bal)}</b>` : "pagado"}</td></tr>`).join("")}</table>` : ""}
<h3 style="margin:20px 0 6px">Clientes nuevos</h3><p style="margin:0;font-size:14px">${newLeads} solicitud(es) esta semana · ${openLeads} abierta(s)</p>
${visits.length ? `<h3 style="margin:20px 0 6px">Visitas de esta semana</h3><ul style="padding-left:18px;margin:0;font-size:14px;line-height:1.6">${visits.map((v) => `<li>${esc(v.name)} · ${esc(when(v.visit_at))}</li>`).join("")}</ul>` : ""}
<p style="margin-top:22px"><a href="${APP}" style="background:#a24c1c;color:#fff;padding:11px 18px;border-radius:999px;text-decoration:none;font-weight:bold">Abrir Mi negocio</a></p></div></div>`;
    const r = await fetch("https://api.resend.com/emails", { method: "POST", headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from: Deno.env.get("NOTIFY_FROM") || "Sonec <onboarding@resend.dev>", to: [to], subject: `Tu semana en Sonec: ${pushBody}`.slice(0, 150), html }) });
    if (!r.ok) { console.log("weekly: Resend", r.status, (await r.text()).slice(0, 300)); await db.from("settings").update({ weekly_sent_at: s.weekly_sent_at }).eq("owner", s.owner); out.push("send failed"); continue; }
    out.push("sent");
  }
  return json({ msg: out.join(",") || "no owners" });
});
