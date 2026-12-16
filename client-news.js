/* Sonec client portal: what changed since the last visit (story slides), the project's history from the start,
   the photo list and "notify me" on the phone. Loaded after shared.js and before client.js. */
(function () {
const S = SONEC, t = S.t, esc = S.esc;
Object.assign(S.T.es, {
  cnNewT: 'Lo nuevo en tu obra', cnSinceLast: 'Desde tu última visita, {w}', cnSinceStart: 'Así va tu obra', cnPctFrom: 'Pasó de {a}% a {b}%', cnPctNow: 'Va al {p}%',
  cnPhotosT: 'Fotos nuevas', cnPhotoN: 'Foto {a} de {b}', cnStepsT: 'Se terminó', cnStepsMore: 'y {n} más', cnPayT: 'Recibimos tu pago', cnPayThanks: '¡Gracias! Tu recibo está en Pagos.',
  cnMsgT: '{n} te escribió', cnMsgBtn: 'Responder', cnNeedT: 'Lo que necesitamos de ti', cnNextT: 'Lo que sigue', cnNextNone: 'Ya no quedan pasos pendientes.', cnSeeWork: 'Ver mi obra',
  cnNews: 'Hay {n} novedades desde tu última visita', cnNews1: 'Hay 1 novedad desde tu última visita', cnSee: 'Ver', cnReplay: 'Ver lo nuevo otra vez',
  cnTabWork: 'Avance', cnTabMoney: 'Pagos', cnTabHist: 'Desde el inicio',
  cnClose: 'Cerrar', cnPrev: 'Anterior', cnNext: 'Siguiente', cnPause: 'Pausar', cnPlay: 'Seguir',
  cnProgT: 'Cómo va tu obra', cnStepNow: 'Paso actual', cnStepsDone: '{a} de {b} pasos terminados', cnHistory: 'Ver todo desde el inicio', cnDoneAll: '¡Obra terminada!',
  cnPhotosCard: 'Fotos de la obra', cnSeeAll: 'Ver todas ({n})', cnNoPhotos: 'Aquí van a aparecer las fotos del avance.', cnNew: 'Nuevo',
  cnPayCard: 'Tus pagos', cnPaidOf: 'Pagaste {a} de {b}', cnNextPay: 'Próximo pago', cnAllPaid: 'Todo pagado', cnSeePays: 'Ver pagos y recibos',
  cnFeedT: 'Últimas novedades', cnFeedAll: 'Ver todas', cnNone: 'Todavía no hay novedades. Te avisamos cuando las haya.',
  ev_photos: '{n} fotos nuevas', ev_photo1: '1 foto nueva', ev_text: 'Novedad de la obra', ev_step: 'Se terminó: {s}', ev_pay: 'Pago recibido: {a}', ev_msg: 'Mensaje de {n}', ev_doc: 'Documento para firmar', ev_co: 'Cambio para aprobar', ev_start: 'Empezó la obra', ev_today: 'Hoy: la obra va al {p}%',
  histT: 'Tu obra desde el inicio', histSub: 'Todo lo que pasó, en orden, con las fotos.', histStart: 'Inicio', histEmpty: 'Todavía no hay historia que mostrar.',
  pushT: 'Avísame de las novedades', pushS: 'Te llega un aviso al celular cuando haya fotos nuevas, un paso terminado, un pago recibido o un mensaje.', pushBtn: 'Activar avisos', pushOn: 'Avisos activados en este celular', pushOff: 'Apagar avisos', pushOk: 'Listo, te vamos a avisar.', pushNo: 'No se activaron. Revisa los permisos de notificaciones del navegador.',
  pushIos: 'En iPhone, primero agrega este portal a tu pantalla de inicio. Después ábrelo desde ahí y toca Activar avisos.', pushIosBtn: 'Cómo agregarlo', pushNotSup: 'Este navegador no permite avisos.',
  ago0: 'hoy', ago1: 'ayer', agoD: 'hace {n} días', agoW: 'hace {n} semanas', agoM: 'hace {n} meses',
});
Object.assign(S.T.en, {
  cnNewT: 'What is new on your project', cnSinceLast: 'Since your last visit, {w}', cnSinceStart: 'How your project is going', cnPctFrom: 'Went from {a}% to {b}%', cnPctNow: '{p}% done',
  cnPhotosT: 'New photos', cnPhotoN: 'Photo {a} of {b}', cnStepsT: 'Finished', cnStepsMore: 'and {n} more', cnPayT: 'We received your payment', cnPayThanks: 'Thank you! Your receipt is in Payments.',
  cnMsgT: '{n} wrote to you', cnMsgBtn: 'Reply', cnNeedT: 'What we need from you', cnNextT: 'What is next', cnNextNone: 'No steps left.', cnSeeWork: 'See my project',
  cnNews: '{n} new things since your last visit', cnNews1: '1 new thing since your last visit', cnSee: 'See', cnReplay: 'See what is new again',
  cnTabWork: 'Progress', cnTabMoney: 'Payments', cnTabHist: 'From the start',
  cnClose: 'Close', cnPrev: 'Previous', cnNext: 'Next', cnPause: 'Pause', cnPlay: 'Play',
  cnProgT: 'How your project is going', cnStepNow: 'Current step', cnStepsDone: '{a} of {b} steps finished', cnHistory: 'See everything from the start', cnDoneAll: 'Project finished!',
  cnPhotosCard: 'Project photos', cnSeeAll: 'See all ({n})', cnNoPhotos: 'Progress photos will show up here.', cnNew: 'New',
  cnPayCard: 'Your payments', cnPaidOf: 'You paid {a} of {b}', cnNextPay: 'Next payment', cnAllPaid: 'All paid', cnSeePays: 'See payments and receipts',
  cnFeedT: 'Latest news', cnFeedAll: 'See all', cnNone: 'No news yet. We will let you know when there is.',
  ev_photos: '{n} new photos', ev_photo1: '1 new photo', ev_text: 'Project news', ev_step: 'Finished: {s}', ev_pay: 'Payment received: {a}', ev_msg: 'Message from {n}', ev_doc: 'Document to sign', ev_co: 'Change to approve', ev_start: 'The project started', ev_today: 'Today: {p}% done',
  histT: 'Your project from the start', histSub: 'Everything that happened, in order, with the photos.', histStart: 'Start', histEmpty: 'No history to show yet.',
  pushT: 'Let me know about news', pushS: 'Get a notice on your phone when there are new photos, a finished step, a payment received or a message.', pushBtn: 'Turn on notices', pushOn: 'Notices are on for this phone', pushOff: 'Turn off notices', pushOk: 'Done, we will let you know.', pushNo: 'They were not turned on. Check the browser notification permissions.',
  pushIos: 'On iPhone, first add this portal to your Home Screen. Then open it from there and tap Turn on notices.', pushIosBtn: 'How to add it', pushNotSup: 'This browser does not allow notices.',
  ago0: 'today', ago1: 'yesterday', agoD: '{n} days ago', agoW: '{n} weeks ago', agoM: '{n} months ago',
});

const ts = v => { if (!v) return 0; const s = String(v); const d = new Date(/^\d{4}-\d{2}-\d{2}$/.test(s) ? s + 'T12:00:00' : s); return isNaN(d) ? 0 : d.getTime(); };
const ld = ms => { const d = new Date(ms); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
const ago = ms => { const d = Math.floor((Date.now() - ms) / 864e5); return d <= 0 ? t('ago0') : d === 1 ? t('ago1') : d < 14 ? t('agoD').replace('{n}', d) : d < 60 ? t('agoW').replace('{n}', Math.round(d / 7)) : t('agoM').replace('{n}', Math.round(d / 30)); };
const team = (contact) => (contact && contact.name) || 'Sonec';

/* ---------- everything that happened, newest first ---------- */
function feed(b, contact) {
  const ev = [];
  (b.updates || []).forEach(u => ev.push({ k: (u.photos || []).length ? 'photos' : 'text', at: ts(u.created_at), u }));
  (b.steps || []).forEach(s => { if (s.done && s.done_at) ev.push({ k: 'step', at: ts(s.done_at), s }); });
  (b.payments || []).forEach(x => ev.push({ k: 'pay', at: ts(x.paid_on), x }));
  (b.comments || []).forEach(m => { if (m.author !== 'client') ev.push({ k: 'msg', at: ts(m.created_at), m }); });
  (b.documents || []).forEach(d => { if (d.status === 'sent') ev.push({ k: 'doc', at: ts(d.created_at), d }); });
  (b.change_orders || []).forEach(x => { if (x.status === 'pending') ev.push({ k: 'co', at: ts(x.created_at), x }); });
  ev.forEach(e => { e.team = team(contact); });
  return ev.filter(e => e.at).sort((a, z) => z.at - a.at);
}
function evTitle(e) {
  const n = e.u ? (e.u.photos || []).length : 0;
  return e.k === 'photos' ? (n === 1 ? t('ev_photo1') : t('ev_photos').replace('{n}', n)) : e.k === 'text' ? t('ev_text') : e.k === 'step' ? t('ev_step').replace('{s}', e.s.title)
    : e.k === 'pay' ? t('ev_pay').replace('{a}', S.money(e.x.amount)) : e.k === 'msg' ? t('ev_msg').replace('{n}', e.m.name || e.team) : e.k === 'doc' ? t('ev_doc') : t('ev_co');
}
const evSub = e => e.k === 'photos' || e.k === 'text' ? (e.u.body || '') : e.k === 'msg' ? e.m.body : e.k === 'co' ? e.x.title : '';
const evTab = e => ({ photos: 'updates', text: 'updates', step: 'steps', pay: 'pays', msg: 'messages', doc: 'docs', co: 'changes' })[e.k];
const ICO = { photos: '<rect x="3" y="6" width="18" height="14" rx="2"/><circle cx="12" cy="13" r="3.5"/><path d="M8 6l1.5-2h5L16 6"/>', text: '<path d="M5 5h14v10H9l-4 4z"/>', step: '<path d="m6 12 4 4 8-9"/>', pay: '<rect x="3" y="6" width="18" height="12" rx="2"/><circle cx="12" cy="12" r="2.5"/>', msg: '<path d="M4 5h16v11H9l-5 4z"/>', doc: '<path d="M6 3h9l4 4v14H6z"/><path d="M14 3v5h5"/>', co: '<path d="M12 5v14M5 12h14"/>', start: '<path d="M5 21V4h11l-2 4 2 4H5"/>', today: '<circle cx="12" cy="12" r="8"/><path d="M12 8v4l3 2"/>' };
const ico = k => `<span class="ev-ico k-${k}" aria-hidden="true"><svg viewBox="0 0 24 24">${ICO[k] || ICO.text}</svg></span>`;

/* ---------- last visit: kept on this phone per project ---------- */
const KEY = id => 'sonec-seen-' + id;
function lastSeen(b) {
  let v = null; try { v = JSON.parse(localStorage.getItem(KEY(b.project.id)) || 'null'); } catch (_) {}
  if (v && v.at) return v;
  // First time with this feature: if they opened the portal before, show the last two weeks.
  let visits = 0; try { visits = +(localStorage.getItem('sonec-visits') || 0); } catch (_) {}
  return visits > 1 ? { at: Date.now() - 14 * 864e5, pct: null, guess: true } : null;
}
function markSeen(b, pct) { try { localStorage.setItem(KEY(b.project.id), JSON.stringify({ at: Date.now(), pct })); } catch (_) {} }

/* ---------- story slides: what changed since the last visit ---------- */
function slides(b, c, prev, contact, need) {
  const since = prev ? prev.at : 0, ev = feed(b, contact).filter(e => e.at > since), L = [];
  if (!ev.length) return [];
  const pctLine = prev && prev.pct != null && prev.pct !== c.pct ? t('cnPctFrom').replace('{a}', prev.pct).replace('{b}', c.pct) : t('cnPctNow').replace('{p}', c.pct);
  L.push({ cls: 'intro', html: `<p class="st-kick">${esc(prev && !prev.guess ? t('cnSinceLast').replace('{w}', ago(prev.at)) : t('cnSinceStart'))}</p><h2>${esc(b.project.title)}</h2>
    <div class="st-ring"><svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="50" fill="none" stroke="rgba(255,255,255,.18)" stroke-width="12"/><circle class="st-arc" cx="60" cy="60" r="50" fill="none" stroke="#f3a26a" stroke-width="12" stroke-linecap="round" pathLength="100" stroke-dasharray="100" style="--from:${100 - (prev && prev.pct != null ? prev.pct : 0)};--to:${100 - c.pct}"/></svg><b>${c.pct}%</b></div>
    <p class="st-big">${esc(pctLine)}</p>` });
  const ph = ev.filter(e => e.k === 'photos').flatMap(e => (e.u.photos || []).map(p => ({ p, e }))).slice(0, 8);
  ph.forEach((x, i) => L.push({ cls: 'photo', html: `<img src="${esc(API.photoUrl(x.p))}" alt="${esc(t('cnPhotoN').replace('{a}', i + 1).replace('{b}', ph.length))}"><div class="st-cap"><p class="st-kick">${esc(t('cnPhotosT'))} · ${esc(ago(x.e.at))}</p>${x.e.u.body ? `<p>${esc(x.e.u.body)}</p>` : ''}<small>${esc(t('cnPhotoN').replace('{a}', i + 1).replace('{b}', ph.length))}</small></div>` }));
  const st = ev.filter(e => e.k === 'step');
  if (st.length) L.push({ cls: 'steps', html: `<p class="st-kick">${esc(t('cnStepsT'))}</p><ul class="st-list">${st.slice(0, 5).map(e => `<li><span aria-hidden="true">✓</span>${esc(e.s.title)}</li>`).join('')}</ul>${st.length > 5 ? `<p class="st-sub">${esc(t('cnStepsMore').replace('{n}', st.length - 5))}</p>` : ''}<p class="st-sub">${esc(t('cnStepsDone').replace('{a}', c.sd).replace('{b}', b.steps.length))}</p>` });
  ev.filter(e => e.k === 'pay').slice(0, 2).forEach(e => L.push({ cls: 'pay', html: `<p class="st-kick">${esc(t('cnPayT'))}</p><p class="st-amt">${esc(S.money(e.x.amount))}</p><p class="st-sub">${esc(S.fdate(e.x.paid_on))} · ${esc(t('cnPayThanks'))}</p>` }));
  const ms = ev.filter(e => e.k === 'msg');
  if (ms.length) L.push({ cls: 'msg', html: `<p class="st-kick">${esc(t('cnMsgT').replace('{n}', ms[0].m.name || ms[0].team))}</p><blockquote>${esc(ms[0].m.body.slice(0, 280))}</blockquote>`, act: { tab: 'messages', label: t('cnMsgBtn') } });
  const acts = (need || []).filter(x => !x.ok && !x.info && x.btn);
  if (acts.length) L.push({ cls: 'need', html: `<p class="st-kick">${esc(t('cnNeedT'))}</p><p class="st-big">${esc(acts[0].txt)}</p><p class="st-sub">${esc(acts[0].sub || '')}</p>`, act: { need: acts[0], label: acts[0].btn } });
  const nx = b.steps.find(s => !s.done);
  L.push({ cls: 'next', html: `<p class="st-kick">${esc(t('cnNextT'))}</p><p class="st-big">${esc(nx ? nx.title : c.pct >= 100 ? t('cnDoneAll') : t('cnNextNone'))}</p>${nx && nx.due_date ? `<p class="st-sub">${esc(S.fdate(nx.due_date))}</p>` : ''}`, act: { close: true, label: t('cnSeeWork') } });
  return L;
}

/* ---------- full-screen story player ---------- */
function story(list, onAct) {
  if (!list.length || document.querySelector('.story')) return;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches, DUR = 6000, back = document.activeElement;
  let i = 0, t0 = 0, left = DUR, paused = false, raf = 0;
  const el = document.createElement('div'); el.className = 'story'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true'); el.setAttribute('aria-label', t('cnNewT'));
  el.innerHTML = `<div class="st-bars">${list.map(() => '<i><b></b></i>').join('')}</div>
    <div class="st-top"><span>${esc(t('cnNewT'))}</span><button class="st-pp" aria-label="${esc(t('cnPause'))}">❚❚</button><button class="st-x" aria-label="${esc(t('cnClose'))}">✕</button></div>
    <div class="st-stage" aria-live="polite"></div>
    <button class="st-nav st-l" aria-label="${esc(t('cnPrev'))}"></button><button class="st-nav st-r" aria-label="${esc(t('cnNext'))}"></button>
    <div class="st-foot"></div>`;
  const bars = [...el.querySelectorAll('.st-bars b')], stage = el.querySelector('.st-stage'), foot = el.querySelector('.st-foot'), pp = el.querySelector('.st-pp');
  const close = () => { cancelAnimationFrame(raf); removeEventListener('keydown', key); el.classList.add('out'); setTimeout(() => el.remove(), reduce ? 0 : 180); back && back.focus && back.focus(); };
  const tick = now => { if (paused) return; const p = Math.min(1, 1 - (left - (now - t0)) / DUR); bars[i].style.width = (p * 100) + '%'; if (p >= 1) return go(i + 1); raf = requestAnimationFrame(tick); };
  const run = () => { cancelAnimationFrame(raf); t0 = performance.now(); raf = requestAnimationFrame(tick); };
  function go(n) {
    if (n >= list.length) return close(); if (n < 0) n = 0;
    i = n; left = DUR; bars.forEach((x, k) => { x.style.width = k < i ? '100%' : '0%'; });
    const s = list[i]; stage.className = 'st-stage st-' + s.cls; stage.innerHTML = `<div class="st-card">${s.html}</div>`;
    foot.innerHTML = s.act ? `<button class="primary st-act">${esc(s.act.label)}</button>` : '';
    run();
  }
  const pause = v => { paused = v; pp.textContent = v ? '▶' : '❚❚'; pp.setAttribute('aria-label', t(v ? 'cnPlay' : 'cnPause')); if (v) { cancelAnimationFrame(raf); left -= performance.now() - t0; } else { t0 = performance.now(); raf = requestAnimationFrame(tick); } };
  const key = e => { if (e.key === 'Escape') close(); else if (e.key === 'ArrowRight') go(i + 1); else if (e.key === 'ArrowLeft') go(i - 1); else if (e.key === ' ' && e.target === document.body) { e.preventDefault(); pause(!paused); } };
  el.addEventListener('click', e => {
    if (e.target.closest('.st-x')) return close();
    if (e.target.closest('.st-pp')) return pause(!paused);
    if (e.target.closest('.st-act')) { const a = list[i].act; close(); return onAct && onAct(a); }
    if (e.target.closest('.st-l')) return go(i - 1);
    if (e.target.closest('.st-r')) return go(i + 1);
  });
  // hold to pause, like stories
  let hold = 0; el.addEventListener('pointerdown', e => { if (e.target.closest('button')) return; hold = setTimeout(() => pause(true), 250); });
  el.addEventListener('pointerup', () => { if (hold) { clearTimeout(hold); hold = 0; if (paused && !pp.matches(':focus')) pause(false); } });
  addEventListener('keydown', key); document.body.appendChild(el); go(0); el.querySelector('.st-x').focus({ preventScroll: true });
}

/* ---------- history from the start (used by the Avance tab) ---------- */
function history(b, c, contact, prev) {
  const ev = feed(b, contact).filter(e => e.k !== 'doc' && e.k !== 'co').slice().reverse();
  const since = prev ? prev.at : Date.now();
  const start = ts(b.project.start_date) || (ev[0] && ev[0].at) || 0;
  const rows = [], mon = ms => new Date(ms).toLocaleDateString(S.L === 'en' ? 'en-US' : 'es-MX', { month: 'long', year: 'numeric' });
  let lastMonth = '';
  if (start) { lastMonth = mon(start); rows.push(`<li class="hi-month" aria-hidden="true"><span>${esc(lastMonth)}</span></li>`); }
  if (start) rows.push(`<li class="hi-start">${ico('start')}<div><small>${esc(S.fdate(ld(start)))}</small><b>${esc(t('ev_start'))}</b></div></li>`);
  ev.forEach(e => {
    const m = mon(e.at);
    if (m !== lastMonth) { rows.push(`<li class="hi-month" aria-hidden="true"><span>${esc(m)}</span></li>`); lastMonth = m; }
    const isNew = e.at > since, sub = evSub(e);
    rows.push(`<li${isNew ? ' class="new"' : ''}>${ico(e.k)}<div><small>${esc(S.fdate(ld(e.at)))}${isNew ? ` <span class="newpill">${esc(t('cnNew'))}</span>` : ''}</small><b>${esc(evTitle(e))}</b>${sub ? `<p>${esc(sub)}</p>` : ''}${e.k === 'photos' ? S.photos(e.u.photos) : ''}</div></li>`);
  });
  rows.push(`<li class="hi-today">${ico('today')}<div><b>${esc(t('ev_today').replace('{p}', c.pct))}</b><div class="bar"><i style="width:${c.pct}%"></i></div></div></li>`);
  return `<div class="card"><h2>${esc(t('histT'))}</h2><p class="sub">${esc(t('histSub'))}</p>${ev.length || start ? `<ol class="hist">${rows.join('')}</ol>` : `<p class="sub">${esc(t('histEmpty'))}</p>`}</div>`;
}

/* ---------- notices on the phone ---------- */
const isIOS = /iPhone|iPad|iPod/.test(navigator.userAgent) || (/Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints > 1);
const standalone = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
const PKEY = id => 'sonec-push-' + id;
function pushState(b) {
  let on = false; try { on = localStorage.getItem(PKEY(b.project.id)) === '1'; } catch (_) {}
  if (on) return 'on';
  if (!('serviceWorker' in navigator) || !('PushManager' in window) || !('Notification' in window)) return isIOS && !standalone() ? 'ios' : 'unsupported';
  if (Notification.permission === 'denied') return 'denied';
  return 'off';
}
async function pushOn(tok, b) {
  const key = await API.clientPushKey(tok); if (!key) throw new Error('nokey');
  const perm = await Notification.requestPermission(); if (perm !== 'granted') throw new Error('perm');
  const reg = await navigator.serviceWorker.ready;
  const raw = Uint8Array.from(atob(key.replace(/-/g, '+').replace(/_/g, '/') + '==='.slice((key.length + 3) % 4)), ch => ch.charCodeAt(0));
  const sub = (await reg.pushManager.getSubscription()) || (await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: raw }));
  const j = sub.toJSON(); await API.clientPushSave(tok, j.endpoint, j.keys.p256dh, j.keys.auth, S.L);
  try { localStorage.setItem(PKEY(b.project.id), '1'); } catch (_) {}
}
async function pushOff(tok, b) {
  try { const reg = await navigator.serviceWorker.ready, sub = await reg.pushManager.getSubscription(); if (sub) await API.clientPushOff(tok, sub.endpoint); } catch (_) {}
  try { localStorage.removeItem(PKEY(b.project.id)); } catch (_) {}
}
function pushCard(b) {
  const st = pushState(b);
  if (st === 'unsupported') return '';
  const bell = '<span class="ev-ico k-bell" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4z"/><path d="M10 20a2 2 0 0 0 4 0"/></svg></span>';
  if (st === 'on') return `<div class="card pushc on">${bell}<div><b>${esc(t('pushOn'))}</b></div><button class="linkbtn" data-push="off">${esc(t('pushOff'))}</button></div>`;
  return `<div class="card pushc">${bell}<div><b>${esc(t('pushT'))}</b><small>${esc(st === 'ios' ? t('pushIos') : st === 'denied' ? t('pushNo') : t('pushS'))}</small></div>${st === 'ios' ? `<button class="btn2" data-push="ios">${esc(t('pushIosBtn'))}</button>` : st === 'denied' ? '' : `<button class="primary" data-push="on">${esc(t('pushBtn'))}</button>`}</div>`;
}

/* On iPhone a Home Screen portal must keep its private link: a manifest made on the fly with this page's own address. */
function manifest() {
  if (document.querySelector('link[rel=manifest]')) return;
  try {
    const here = location.href.split('#')[0], base = new URL('./', location.href).href;
    const m = { name: 'Mi proyecto · Sonec', short_name: 'Mi proyecto', start_url: here, scope: base, display: 'standalone', background_color: '#0d0d0f', theme_color: '#0d0d0f',
      icons: [{ src: base + 'icon-192.png', sizes: '192x192', type: 'image/png' }, { src: base + 'icon-512.png', sizes: '512x512', type: 'image/png' }] };
    const l = document.createElement('link'); l.rel = 'manifest'; l.href = 'data:application/manifest+json,' + encodeURIComponent(JSON.stringify(m)); document.head.appendChild(l);
  } catch (_) {}
}
if (new URLSearchParams(location.search).get('p')) manifest();
if ('serviceWorker' in navigator) addEventListener('load', () => { navigator.serviceWorker.register('sw.js').catch(() => {}); });

S.cn = { ts, feed, evTitle, evSub, evTab, ico, ago, lastSeen, markSeen, slides, story, history, pushState, pushOn, pushOff, pushCard };
})();
