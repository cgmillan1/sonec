/* Sonec data layer: every read and write goes through window.API. */
(function () {
  if (window.SONEC_MOCK) { window.API = window.SONEC_MOCK; return; }
  const cfg = window.SONEC_CONFIG || {};
  const ready = !!(cfg.url && cfg.key && window.supabase);
  const sb = ready ? window.supabase.createClient(cfg.url, cfg.key) : null;
  const ok = ({ data, error }) => { if (error) throw new Error(error.message || String(error)); return data; };
  /* ---------- private photos and documents: signed links that expire (6 h), cached in memory ---------- */
  const SIGN = 'sb-sign:', TTL = 6 * 3600, signed = {}; let clientTok = null, lastClientSign = 0;
  const signedNow = (b, p) => { const x = signed[b + '/' + p]; return x && x.until > Date.now() ? x.url : null; };
  const keep = (b, p, url) => { if (url) signed[b + '/' + p] = { url, until: Date.now() + (TTL - 600) * 1000 }; };
  async function clientFiles() {
    if (!sb || !clientTok) return;
    try {
      const { data, error } = await sb.functions.invoke('client-files', { body: { tok: clientTok } });
      if (error || !data) return;
      ['photos', 'docs'].forEach(b => Object.entries(data[b] || {}).forEach(([p, u]) => keep(b, p, u)));
    } catch (_) {}
  }
  async function signMany(bucket, paths) {
    const need = [...new Set(paths)].filter(p => p && !signedNow(bucket, p));
    if (!sb || !need.length) return;
    try {
      const { data: { session } } = await sb.auth.getSession();
      if (session) {
        for (let i = 0; i < need.length; i += 100) {
          const { data } = await sb.storage.from(bucket).createSignedUrls(need.slice(i, i + 100), TTL);
          (data || []).forEach(x => keep(bucket, x.path, x.signedUrl));
        }
      } else if (clientTok && Date.now() - lastClientSign > 60000) { lastClientSign = Date.now(); await clientFiles(); }
    } catch (_) {}
  }
  /* swap placeholders in src, href, poster and data-photo for signed links whenever the page changes */
  const ATTRS = ['src', 'href', 'poster', 'data-photo'];
  let hydrating = false, again = false;
  async function hydrate() {
    if (hydrating) { again = true; return; } hydrating = true;
    try {
      do {
        again = false;
        const els = document.querySelectorAll(ATTRS.map(a => `[${a}^="${SIGN}"]`).join(','));
        if (!els.length) break;
        const want = { photos: [], docs: [] };
        els.forEach(el => ATTRS.forEach(a => { const v = el.getAttribute(a); if (v && v.startsWith(SIGN)) { const [b, ...rest] = v.slice(SIGN.length).split('/'); const p = rest.join('/').split(/[#?]/)[0]; if (want[b]) want[b].push(p); } }));
        await Promise.all(Object.entries(want).map(([b, ps]) => signMany(b, ps)));
        els.forEach(el => ATTRS.forEach(a => {
          const v = el.getAttribute(a); if (!v || !v.startsWith(SIGN)) return;
          const [b, ...rest] = v.slice(SIGN.length).split('/'); const full = rest.join('/'); const p = full.split(/[#?]/)[0]; const tail = full.slice(p.length);
          const u = signedNow(b, p); if (u) el.setAttribute(a, tail.startsWith('?') ? u + '&' + tail.slice(1) : u + tail);
        }));
      } while (again);
    } finally { hydrating = false; }
  }
  let hTimer = 0;
  const kick = () => { clearTimeout(hTimer); hTimer = setTimeout(hydrate, 20); };
  if (typeof MutationObserver !== 'undefined') {
    const start = () => { new MutationObserver(kick).observe(document.documentElement, { subtree: true, childList: true, attributes: true, attributeFilter: ATTRS }); kick(); };
    if (document.documentElement) start(); else document.addEventListener('DOMContentLoaded', start);
  }
  const CHILD = ['items', 'materials', 'steps', 'updates', 'payments', 'milestones', 'change_orders', 'budget', 'expenses', 'comments', 'documents'];

  window.API = {
    ready,
    CHILD,
    async session() { return ok(await sb.auth.getSession()).session; },
    onAuth(cb) { sb.auth.onAuthStateChange((_e, s) => cb(s)); },
    async signIn(email, password) { return ok(await sb.auth.signInWithPassword({ email, password })); },
    async pinSignIn(pin) {
      // el PIN se revisa en el servidor (pin-login); aqui solo canjeamos el enlace de un solo uso por la sesion
      const { data, error } = await sb.functions.invoke('pin-login', { body: { pin } });
      if (error) { let code = 'server'; try { code = (await error.context.json()).error || code; } catch (_) {} const e = new Error(code); e.code = code; throw e; }
      return ok(await sb.auth.verifyOtp({ token_hash: data.token_hash, type: 'magiclink' }));
    },
    async signOut() { await sb.auth.signOut(); },

    async getSettings() {
      const rows = ok(await sb.from('settings').select('*').limit(1));
      return rows[0] || {};   // la fila la crea el dueno una sola vez; nadie mas puede crear otra
    },
    async saveSettings(patch) { return ok(await sb.from('settings').update(patch).not('owner', 'is', null).select().single()); },

    /* every project with all of its rows, for the dashboard */
    async loadAll() {
      const projects = ok(await sb.from('projects').select('*').order('created_at', { ascending: false }));
      const out = {};
      projects.forEach(p => { out[p.id] = { project: p }; CHILD.forEach(t => out[p.id][t] = []); });
      await Promise.all(CHILD.map(async t => {
        const rows = ok(await sb.from(t).select('*'));
        rows.forEach(r => out[r.project_id] && out[r.project_id][t].push(r));
      }));
      return projects.map(p => out[p.id]);
    },
    async insert(table, row) { return ok(await sb.from(table).insert(row).select().single()); },
    async insertMany(table, rows) { return rows.length ? ok(await sb.from(table).insert(rows).select()) : []; },
    async update(table, id, patch) { return ok(await sb.from(table).update(patch).eq('id', id).select().single()); },
    async remove(table, id) { ok(await sb.from(table).delete().eq('id', id)); },
    async markSeen(projectId) { ok(await sb.from('comments').update({ seen: true }).eq('project_id', projectId).eq('author', 'client').eq('seen', false)); },

    async upload(bucket, path, blob) { ok(await sb.storage.from(bucket).upload(path, blob, { contentType: blob.type || 'image/jpeg', upsert: false })); return path; },
    async removeFiles(bucket, paths) { if (paths && paths.length) ok(await sb.storage.from(bucket).remove(paths)); },
    async listFolder(bucket, folder) { return (ok(await sb.storage.from(bucket).list(folder, { limit: 1000 })) || []).map(f => folder + '/' + f.name); },
    /* photos and docs are private: placeholders are swapped for signed links by the watcher above */
    docUrl(path) { return signedNow('docs', path) || SIGN + 'docs/' + path; },
    photoUrl(path) { return signedNow('photos', path) || SIGN + 'photos/' + path; },
    async signUrl(bucket, path) { await signMany(bucket, [path]); return signedNow(bucket, path) || ''; },
    async receiptUrl(path) { return ok(await sb.storage.from('receipts').createSignedUrl(path, 600)).signedUrl; },

    async pushKey() { return ok(await sb.rpc('push_public_key')); },
    async savePush(sub, lang) { ok(await sb.from('push_subscriptions').upsert({ endpoint: sub.endpoint, p256dh: sub.keys.p256dh, auth: sub.keys.auth, lang: lang === 'en' ? 'en' : 'es', user_agent: navigator.userAgent.slice(0, 300) }, { onConflict: 'endpoint' })); },
    async pushLang(endpoint, lang) { ok(await sb.from('push_subscriptions').update({ lang: lang === 'en' ? 'en' : 'es' }).eq('endpoint', endpoint)); },
    async listLeads() { return ok(await sb.from('leads').select('*').order('created_at', { ascending: false }).limit(200)); },
    async submitLead(f) { ok(await sb.rpc('submit_lead', { who: f.name, tel: f.phone, mail: f.email, town: f.city, svc: f.service, msg: f.message, lng: f.lang })); },
    /* client side: no login, only the private token */
    async payCreate(tok, milestone, method, lang) {
      const { data, error } = await sb.functions.invoke('pay-create', { body: { tok, milestone, method, lang } });
      if (error) { let code = 'error'; try { code = (await error.context.json()).error || code; } catch (_) {} throw new Error(code); }
      return data;
    },
    async stripeConnect(action) {
      const { data, error } = await sb.functions.invoke('stripe-connect', { body: { action } });
      if (error) { let code = 'error'; try { code = (await error.context.json()).error || code; } catch (_) {} throw new Error(code); }
      return data;
    },
    /* subcontractors (team.js): everything the owner needs for the Team screen in one round trip */
    async crewLoad() {
      const since = new Date(Date.now() - 35 * 864e5).toISOString(), d2 = new Date(Date.now() - 2 * 864e5).toISOString(), d8 = new Date(Date.now() - 8 * 864e5).toISOString();
      await sb.rpc('crew_tidy').then(() => {}, () => {});
      const [crew, jobs, entries, checks, photos, days, pays, notes] = await Promise.all([
        sb.from('crew').select('id,name,phone,trade,rate,token,active,lang,created_at').order('name'),
        sb.from('crew_jobs').select('crew_id,project_id'),
        sb.from('time_entries').select('id,crew_id,project_id,in_at,out_at,how,last_ok_at,last_seen_at,cut,claimed,fixed,note,pay_id').or(`in_at.gte.${since},out_at.is.null`).order('in_at'),
        sb.from('crew_checks').select('crew_id,project_id,at,ok').gte('at', d2).order('at'),
        sb.from('crew_photos').select('id,crew_id,project_id,path,taken_at,ok').gte('taken_at', d8).order('taken_at'),
        sb.from('crew_days').select('crew_id,day,sent_at').gte('day', since.slice(0, 10)),
        sb.from('crew_pays').select('id,crew_id,amount,hours,method,paid_at').order('paid_at', { ascending: false }).limit(100),
        sb.from('crew_notes').select('id,crew_id,project_id,body,created_at,seen').gte('created_at', since).order('created_at')
      ].map(q => q.then(ok)));
      return { crew, jobs, entries, checks, photos, days, pays, notes };
    },
    async crewJobs(crewId, projectIds) {
      ok(await sb.from('crew_jobs').delete().eq('crew_id', crewId));
      if (projectIds.length) ok(await sb.from('crew_jobs').insert(projectIds.map(project_id => ({ crew_id: crewId, project_id }))));
    },
    async crewUnassign(crewId, projectId) { ok(await sb.from('crew_jobs').delete().eq('crew_id', crewId).eq('project_id', projectId)); },
    async crewPay(cid, through, m) { return ok(await sb.rpc('crew_pay', { cid, through, m })); },
    async clientSiblings(tok) { const r = ok(await sb.rpc('client_siblings', { tok })); return Array.isArray(r) ? r : null; },
    async clientProject(tok) { clientTok = tok; const r = ok(await sb.rpc('client_project', { tok })); if (r) { lastClientSign = Date.now(); await clientFiles(); } return r; },
    async clientPushKey(tok) { return ok(await sb.rpc('client_push_key', { tok })); },
    async clientPushSave(tok, ep, k, a, lg) { return ok(await sb.rpc('client_push_save', { tok, ep, k, a, lg })); },
    async clientPushOff(tok, ep) { return ok(await sb.rpc('client_push_off', { tok, ep })); },
    async clientComment(tok, who, msg) { ok(await sb.rpc('client_comment', { tok, who, msg })); },
    async clientDecide(tok, co, approve, who) { ok(await sb.rpc('client_decide', { tok, co, approve, who })); },
    async clientDecideSigned(tok, co, approve, who, sig) { ok(await sb.rpc('client_decide_signed', { tok, co, approve, who, sig })); },
    async clientSign(tok, doc, who, sig) { ok(await sb.rpc('client_sign', { tok, doc, who, sig })); },
    /* errors go to a private table Victor and Cristian can read; no personal data, no secret link */
    logError(msg, src) {
      if (!sb) return;
      const page = location.pathname.split('/').pop() || 'index.html';
      sb.rpc('log_error', { pg: page, m: String(msg || '').slice(0, 500), s: String(src || '').slice(0, 1500), u: navigator.userAgent.slice(0, 200) }).then(() => {}, () => {});
    },
    /* usage insights: which buttons and screens are used (no personal data) and the Suggestions box */
    track(rows) { if (sb && rows && rows.length) sb.from('events').insert(rows).then(() => {}, () => {}); },
    async feedback(row) { ok(await sb.from('feedback').insert(row)); }
  };

  /* catch what breaks on people's phones so it can be fixed before they call */
  const seen = new Set(); let sent = 0;
  const report = (msg, src) => {
    msg = String(msg || '').replace(/[?#]p=[\w-]+/g, '');
    if (!msg || seen.has(msg) || sent >= 5 || /ResizeObserver loop|Script error\.?$/.test(msg)) return;
    seen.add(msg); sent++; window.API.logError(msg, src);
  };
  addEventListener('error', e => report(e.message, (e.error && e.error.stack) || `${e.filename}:${e.lineno}:${e.colno}`));
  addEventListener('unhandledrejection', e => { const r = e.reason || {}; report(r.message || String(r), r.stack || ''); });
})();
