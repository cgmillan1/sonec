/* Sonec crew page (equipo.html?t=TOKEN): what a subcontractor sees on their phone.
   No login: the private link is the key, and every read and write goes through the crew_* database
   functions, which never return prices, rates, payments or projects the person is not assigned to. */
(() => {
const T = {
es: {
  title: 'Mi trabajo', lang: 'EN', hi: 'Hola, {n}', counting: 'Contando tiempo en', since: 'desde las {t}', lastOk: 'confirmado {t}',
  notCounting: 'No estás en ninguna obra', startsAlone: 'El tiempo empieza solo cuando llegas a una de tus obras, con esta página abierta.',
  arriveBtn: 'Llegué a la obra', stopNow: 'Terminar ahora', stopQ: '¿Terminar tu tiempo ahora?', stopped: 'Listo. Se detuvo el tiempo.',
  qTime: 'Tiempo', qTimeSee: 'Ver mi día', qLoc: 'Ubicación', qLocDo: 'Comprobar ahora', qLocOk: 'En la obra', qLocFar: 'Lejos', qPh: 'Fotos', qPhDo: 'Tomar foto', qSteps: 'Pasos', qStepsDo: 'Marcar terminados', qStepsToday: '{n} hoy',
  locOk: 'Estás en la obra · {d}', locFar: 'Lejos de la obra · {d}', locNone: 'Ubicación sin comprobar', checking: 'Buscando tu ubicación...',
  started: 'Llegaste a {j}. Empezó a contar.', left: 'Saliste de {j}. Se detuvo el tiempo.', leaving: 'Parece que te estás yendo de {j}.',
  away: 'No estás en ninguna obra. La más cerca, {j}, está a {d}.', noSite: 'Victor todavía no puso la ubicación de tus obras. Avísale.', noJobs: 'Todavía no tienes obras asignadas. Avísale a Victor.',
  cutT: 'Tu tiempo terminó a las {t}, la última vez que la app confirmó que estabas en la obra.', cutFix: '¿Te quedaste más? Pon tu hora de salida', claimT: 'Hora de salida', claimHelp: 'Victor verá que la pusiste tú.', claimed: 'Hora de salida guardada. Victor la revisará.',
  gpsOff: 'Activa la ubicación para esta página. Sin ella no se cuenta el tiempo.', gpsHow: 'En el iPhone: Ajustes > Privacidad > Localización > Safari > Al usar. En Android: toca el candado junto a la dirección > Permisos > Ubicación.', gpsBg: 'Deja esta página abierta mientras trabajas. Si la cierras o la dejas de fondo, el tiempo termina en la última vez que se confirmó tu ubicación.',
  myDay: 'Mi día de hoy', noTime: 'Todavía no hay tiempo hoy.', to: 'a', open: 'contando', mat: 'material', fixed: 'corregido', cutTag: 'última confirmación', claimedTag: 'hora puesta por ti',
  material: 'Agregar tiempo de material', matT: 'Tiempo de material', matHelp: 'Si saliste a comprar material, agrega ese tiempo.', job: 'Obra', from: 'Desde', until: 'Hasta', noteL: 'Qué compraste (opcional)', save: 'Guardar', cancel: 'Cancelar', close: 'Cerrar', matSaved: 'Tiempo de material guardado',
  steps: 'Pasos de la obra', stepsHelp: 'Toca los pasos que terminaste.', byYou: 'lo terminaste tú', doneOther: 'ya terminado', noSteps: 'Esta obra todavía no tiene pasos.', stepOn: 'Paso marcado', stepOff: 'Paso desmarcado', notYours: 'Ese paso lo marcó otra persona.',
  photosT: 'Fotos de hoy', addPhoto: '+ Tomar o subir foto', saving: 'Guardando foto...', photoOk: 'Foto guardada', photoFar: 'Foto guardada. Se tomó lejos de la obra.', maxPh: 'Ya subiste 8 fotos hoy, el máximo.', photoErr: 'No se pudo subir la foto. Inténtalo otra vez.',
  send: 'Enviar mi día a Victor', resend: 'Enviar cambios', sendWait: 'Podrás enviar tu día cuando salgas de la obra.', sent: 'Enviado a Victor', sentT: 'Tu día se envió a Victor',
  pending: 'Días sin enviar', sendDay: 'Enviar', myHours: 'Mis horas', thisWeek: 'Esta semana', lastWeek: 'Semana pasada', total: 'Total', notSent: 'sin enviar',
  invalid: 'Este link ya no funciona. Pídele a Victor uno nuevo.', offline: 'Sin conexión. Se volverá a intentar solo.', err: 'Algo falló. Inténtalo otra vez.', tooMany: 'Demasiados intentos. Espera unos minutos.', badTime: 'Esa hora no es válida.', notAllowed: 'Eso ya no se puede cambiar.',
  phT: 'Fotos', phMax: 'Hasta 8 fotos por día. Se guardan con la hora y el lugar.', phTake: 'Tomar foto', phPick: 'Elegir de la galería', phFor: 'Para la obra', noteBtn: 'Nota para Victor', noteT: 'Nota para Victor', noteHelp: 'Escribe lo que Victor debe saber: si te quedaste más tiempo, si faltó material o si hay un problema.', notePh: 'Ej. Me quedé hasta las 6:30 para terminar el tape.', noteQuick: ['Me quedé más tiempo', 'Faltó material', 'Llegué más tarde', 'Hay un problema en la obra'], noteSend: 'Mandar nota', noteSent: 'Nota enviada a Victor', noteEmpty: 'Escribe la nota primero.', notesToday: 'Tus notas de hoy', noteAt: 'a las {t}', badText: 'La nota está vacía o es muy larga.',
  myJob: 'Tu obra', myJobs: 'Tus obras', hereNow: 'Estás aquí', countingHere: 'Contando tiempo aquí', away2: 'A {d} de aquí', noLoc: 'Activa tu ubicación para ver qué tan lejos estás', noSitePin: 'Todavía sin ubicación: Victor tiene que ponerla para que se cuente tu tiempo.', go: 'Cómo llegar', zoneNote: 'Tu tiempo cuenta dentro del círculo ({r} m alrededor de la obra).', youAre: 'Tú',
  help: 'Ayuda', gT: 'Así funciona tu link', gSub: 'Es el mismo link todos los días. Son 4 pasos:', g1: 'Llega a la obra y abre este link. Déjalo abierto mientras trabajas.', g2: 'El tiempo empieza solo cuando estás en la obra y para solo cuando te vas. Si tarda, toca "Llegué a la obra".', g3: 'Toma fotos de tu trabajo y marca los pasos que termines.', g4: 'Al terminar el día toca "Enviar mi día". Victor ve tus horas.', gLoc: 'Cuando el celular pregunte, toca "Permitir" la ubicación. Sin eso no se cuenta tu tiempo.', gSave: 'Guarda este link en tu pantalla de inicio para abrirlo rápido.', gGo: 'Empezar', gOk: 'Entendido',
  dayNames: ['dom', 'lun', 'mar', 'mié', 'jue', 'vie', 'sáb'], privacy: 'Privacidad', terms: 'Términos', locNote: 'Tu ubicación solo se usa mientras esta página está abierta, para contar tus horas en la obra. Victor la ve.'
},
en: {
  title: 'My work', lang: 'ES', hi: 'Hi, {n}', counting: 'Counting time at', since: 'since {t}', lastOk: 'confirmed {t}',
  notCounting: "You're not at a job", startsAlone: 'Time starts by itself when you get to one of your jobs, with this page open.',
  arriveBtn: 'I arrived at the job', stopNow: 'Finish now', stopQ: 'Stop your time now?', stopped: 'Done. Time stopped.',
  qTime: 'Time', qTimeSee: 'See my day', qLoc: 'Location', qLocDo: 'Check now', qLocOk: 'At the job', qLocFar: 'Away', qPh: 'Photos', qPhDo: 'Take photo', qSteps: 'Steps', qStepsDo: 'Check off done', qStepsToday: '{n} today',
  locOk: "You're at the job · {d}", locFar: 'Away from the job · {d}', locNone: 'Location not checked', checking: 'Finding your location...',
  started: 'You arrived at {j}. Time started.', left: 'You left {j}. Time stopped.', leaving: 'Looks like you are leaving {j}.',
  away: "You're not at any job. The closest, {j}, is {d} away.", noSite: "Victor hasn't set the location of your jobs yet. Let him know.", noJobs: "You don't have jobs assigned yet. Let Victor know.",
  cutT: 'Your time ended at {t}, the last time the app confirmed you were at the job.', cutFix: 'Stayed longer? Set your leave time', claimT: 'Leave time', claimHelp: 'Victor will see that you set it.', claimed: 'Leave time saved. Victor will review it.',
  gpsOff: "Turn on location for this page. Without it, time isn't counted.", gpsHow: 'iPhone: Settings > Privacy > Location Services > Safari > While Using. Android: tap the lock next to the address > Permissions > Location.', gpsBg: 'Keep this page open while you work. If you close it or leave it in the background, time ends at the last time your location was confirmed.',
  myDay: 'My day today', noTime: 'No time yet today.', to: 'to', open: 'counting', mat: 'materials', fixed: 'fixed', cutTag: 'last confirmation', claimedTag: 'time set by you',
  material: 'Add materials time', matT: 'Materials time', matHelp: 'If you went out to buy materials, add that time.', job: 'Job', from: 'From', until: 'Until', noteL: 'What you bought (optional)', save: 'Save', cancel: 'Cancel', close: 'Close', matSaved: 'Materials time saved',
  steps: 'Job steps', stepsHelp: 'Tap the steps you finished.', byYou: 'finished by you', doneOther: 'already done', noSteps: "This job doesn't have steps yet.", stepOn: 'Step checked', stepOff: 'Step unchecked', notYours: 'Someone else checked that step.',
  photosT: "Today's photos", addPhoto: '+ Take or upload photo', saving: 'Saving photo...', photoOk: 'Photo saved', photoFar: 'Photo saved. It was taken away from the job.', maxPh: 'You already uploaded 8 photos today, the most allowed.', photoErr: "Couldn't upload the photo. Try again.",
  send: 'Send my day to Victor', resend: 'Send changes', sendWait: 'You can send your day after you leave the job.', sent: 'Sent to Victor', sentT: 'Your day was sent to Victor',
  pending: 'Days not sent', sendDay: 'Send', myHours: 'My hours', thisWeek: 'This week', lastWeek: 'Last week', total: 'Total', notSent: 'not sent',
  invalid: "This link doesn't work anymore. Ask Victor for a new one.", offline: "You're offline. It will try again by itself.", err: 'Something went wrong. Try again.', tooMany: 'Too many tries. Wait a few minutes.', badTime: "That time isn't valid.", notAllowed: "That can't be changed anymore.",
  phT: 'Photos', phMax: 'Up to 8 photos a day. They are saved with the time and place.', phTake: 'Take photo', phPick: 'Choose from gallery', phFor: 'For the job', noteBtn: 'Note for Victor', noteT: 'Note for Victor', noteHelp: 'Write what Victor should know: if you stayed longer, if material was missing or if there is a problem.', notePh: 'E.g. I stayed until 6:30 to finish the tape.', noteQuick: ['I stayed longer', 'Material was missing', 'I arrived later', 'There is a problem at the job'], noteSend: 'Send note', noteSent: 'Note sent to Victor', noteEmpty: 'Write the note first.', notesToday: 'Your notes today', noteAt: 'at {t}', badText: 'The note is empty or too long.',
  myJob: 'Your job', myJobs: 'Your jobs', hereNow: "You're here", countingHere: 'Counting time here', away2: '{d} from here', noLoc: 'Turn on your location to see how far you are', noSitePin: "No location yet: Victor has to set it so your time counts.", go: 'Directions', zoneNote: 'Your time counts inside the circle ({r} m around the job).', youAre: 'You',
  help: 'Help', gT: 'How your link works', gSub: "It's the same link every day. Just 4 steps:", g1: 'Get to the job and open this link. Keep it open while you work.', g2: 'Time starts by itself when you are at the job and stops when you leave. If it takes long, tap "I arrived at the job".', g3: 'Take photos of your work and check off the steps you finish.', g4: 'At the end of the day tap "Send my day". Victor sees your hours.', gLoc: 'When the phone asks, tap "Allow" for location. Without it your time is not counted.', gSave: 'Save this link to your Home Screen to open it fast.', gGo: 'Start', gOk: 'Got it',
  dayNames: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'], privacy: 'Privacy', terms: 'Terms', locNote: 'Your location is only used while this page is open, to count your hours at the job. Victor sees it.'
}};

const $app = document.getElementById('app');
const tok = new URLSearchParams(location.search).get('t') || '';
const cfg = window.SONEC_CONFIG || {};
const sb = window.SONEC_CREW_MOCK || (window.supabase && cfg.url ? window.supabase.createClient(cfg.url, cfg.key, { auth: { persistSession: false, autoRefreshToken: false } }) : null);
let lang = (() => { try { return localStorage.getItem('sonec-crew-lang'); } catch (_) { return null; } })() || ((navigator.language || 'es').startsWith('en') ? 'en' : 'es');
let D = null, urls = {}, gps = 'wait', lastPos = null, lastPingAt = 0, lastState = null, busy = false, pingBusy = false, sheet = null;

const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const t = (k, v) => { let s = (T[lang] || T.es)[k] ?? k; if (v) for (const a in v) s = s.split('{' + a + '}').join(v[a]); return s; };
const loc = () => lang === 'en' ? 'en-US' : 'es-MX';
const tm = iso => new Date(iso).toLocaleTimeString(loc(), { hour: 'numeric', minute: '2-digit' });
const dkey = d => { d = new Date(d); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
const dname = k => { const d = new Date(k + 'T12:00:00'); return t('dayNames')[d.getDay()] + ' ' + d.getDate(); };
const hrs = e => Math.max(0, ((e.out_at ? new Date(e.out_at) : new Date()) - new Date(e.in_at)) / 36e5);
const hm = h => { const m = Math.round(h * 60); return Math.floor(m / 60) + ':' + String(m % 60).padStart(2, '0'); };
const hms = h => { const s = Math.max(0, Math.floor(h * 3600)); return Math.floor(s / 3600) + ':' + String(Math.floor(s / 60) % 60).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0'); };
const fmtD = m => m == null ? '' : m < 1000 ? Math.round(m) + ' m' : (m / 1609.34).toFixed(1) + ' mi';
const dist = (a, b) => { const r = Math.PI / 180, x = (b.lng - a.lng) * r * Math.cos((a.lat + b.lat) / 2 * r), y = (b.lat - a.lat) * r; return Math.sqrt(x * x + y * y) * 6371e3; };
const inside = (j, p) => j && j.lat != null && p && p.acc < 500 && dist(j, p) - Math.min(p.acc, 100) <= j.radius;
const short = s => String(s || '').replace(/ \(.*\)$/, '');
const monday = d => { const x = new Date(d); x.setHours(0, 0, 0, 0); x.setDate(x.getDate() - ((x.getDay() + 6) % 7)); return x; };
const job = id => D.jobs.find(j => j.id === id);
const openE = () => D.entries.find(e => !e.out_at);
const todayK = () => dkey(new Date());
const dayE = k => D.entries.filter(e => dkey(e.in_at) === k).sort((a, b) => a.in_at.localeCompare(b.in_at));
const sentAt = k => (D.days.find(d => d.day === k) || {}).sent_at;
const firstName = n => short(n).split(' ')[0];

function errMsg(e) {
  const m = String(e && e.message || e);
  if (/invalid/.test(m)) return 'invalid';
  if (/too_many/.test(m)) return t('tooMany');
  if (/bad_time/.test(m)) return t('badTime');
  if (/not_allowed/.test(m)) return t('notAllowed');
  if (/not_yours/.test(m)) return t('notYours');
  if (/bad_text/.test(m)) return t('badText');
  if (/Failed to fetch|NetworkError|network/i.test(m) || !navigator.onLine) return t('offline');
  return t('err');
}
async function rpc(fn, args) {
  const { data, error } = await sb.rpc(fn, Object.assign({ tok }, args || {}));
  if (error) throw new Error(error.message);
  return data;
}
let toastT;
function toast(msg) { document.querySelector('.toast')?.remove(); const el = document.createElement('div'); el.className = 'toast'; el.setAttribute('role', 'status'); el.textContent = msg; document.body.append(el); clearTimeout(toastT); toastT = setTimeout(() => el.remove(), 3200); }
function fail(e) { const m = errMsg(e); if (m === 'invalid') return showInvalid(); toast(m); }
function showInvalid() { D = null; $app.innerHTML = `<div class="err card"><h2>Sonec</h2><p>${esc(t('invalid'))}</p></div>`; }

async function load() {
  try {
    const r = await rpc('crew_me');
    if (!r) return showInvalid();
    D = r;
    if (!localStorage.getItem('sonec-crew-lang') && r.me && r.me.lang) lang = r.me.lang;
    render();
    sign();
  } catch (e) { if (!D) $app.innerHTML = `<div class="err card"><p>${esc(errMsg(e) === 'invalid' ? t('invalid') : t('offline'))}</p></div>`; else fail(e); }
}
async function sign() {
  const paths = D.photos.map(p => p.path).filter(p => !urls[p]);
  if (!paths.length || !sb.functions) return;
  try {
    const { data } = await sb.functions.invoke('crew-files', { body: { tok, action: 'sign', paths } });
    Object.assign(urls, (data && data.urls) || {});
    document.querySelectorAll('img[data-path]').forEach(i => { const u = urls[i.dataset.path]; if (u && !i.src) i.src = u; });
  } catch (_) {}
}

/* ---------- location ---------- */
const fresh = () => lastPos && Date.now() - lastPos.t < 30000 ? lastPos : null;
const oneFix = () => fresh() ? Promise.resolve(fresh()) : new Promise(res => {
  if (!navigator.geolocation) return res(null);
  navigator.geolocation.getCurrentPosition(p => { lastPos = { lat: p.coords.latitude, lng: p.coords.longitude, acc: Math.round(p.coords.accuracy), t: Date.now() }; gps = 'on'; res(lastPos); },
    err => { if (err.code === 1) { gps = 'denied'; render(); } res(null); }, { enableHighAccuracy: true, timeout: 15000, maximumAge: 5000 });
});
async function ping(manual) {
  if (pingBusy || !D) return null;
  const p = manual ? await oneFix() : fresh();
  if (!p) { if (manual) toast(t('gpsOff')); return null; }
  pingBusy = true;
  try {
    const r = await rpc('crew_ping', { la: p.lat, lo: p.lng, acc: p.acc, manual: !!manual });
    lastPingAt = Date.now();
    const j = r.project_id && job(r.project_id), name = j ? short(j.title) : '';
    if (r.state === 'started') toast(t('started', { j: name }));
    else if (r.state === 'left') toast(t('left', { j: name }));
    else if (r.state === 'leaving' && lastState !== 'leaving') toast(t('leaving', { j: name }));
    else if (r.state === 'away' && manual) toast(r.dist != null ? t('away', { j: name, d: fmtD(r.dist) }) : t('noSite'));
    const changed = ['started', 'left', 'cut'].includes(r.state) || (manual && r.state === 'in');
    lastState = r.state;
    if (changed || manual) await load(); else { const o = openE(); if (o && r.state === 'in') o.last_ok_at = new Date().toISOString(); render(); }
    return r;
  } catch (e) { fail(e); return null; } finally { pingBusy = false; }
}
let watching = false;
const GKEY = 'sonec-crew-guide-' + tok.slice(0, 8);
function startWatch() {
  if (!navigator.geolocation) { gps = 'denied'; return; }
  watching = true;
  navigator.geolocation.watchPosition(p => {
    const first = !lastPos;
    lastPos = { lat: p.coords.latitude, lng: p.coords.longitude, acc: Math.round(p.coords.accuracy), t: Date.now() };
    if (gps !== 'on') { gps = 'on'; render(); }
    if (!D) return;
    const o = openE(), mine = D.jobs.filter(j => j.lat != null);
    // Ask the server right away when the answer may have changed; otherwise once a minute is enough
    const maybeStart = !o && mine.some(j => inside(j, lastPos));
    const maybeLeave = o && !inside(job(o.project_id), lastPos);
    const gap = Date.now() - lastPingAt;
    if (first || (maybeStart && gap > 10000) || (maybeLeave && gap > 20000) || gap > 60000) ping(false);
  }, err => { if (err.code === 1) { gps = 'denied'; render(); } }, { enableHighAccuracy: true, maximumAge: 5000, timeout: 30000 });
}
// A phone standing still may not send new readings: keep the server informed once a minute while the page is open
setInterval(async () => { if (document.visibilityState !== 'visible' || !D || gps !== 'on') return; if (Date.now() - lastPingAt > 55000) { await oneFix(); ping(false); } }, 20000);
document.addEventListener('visibilitychange', async () => { if (document.visibilityState === 'visible' && D) { lastPos = null; await oneFix(); await ping(false); load(); } });
setInterval(() => { const el = document.getElementById('clock'); const o = D && openE(); if (el && o) el.firstChild.nodeValue = hms(hrs(o)); }, 1000);

/* ---------- screens ---------- */
const IC = {
  clock: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
  pin: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg>',
  cam: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/></svg>',
  list: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 6l2 2 3-3M4 13l2 2 3-3M12 7h8M12 14h8M5 20h15"/></svg>',
  note: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 5h16v11H9l-5 4z"/><path d="M8 9h8M8 12h5"/></svg>',
  nav: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 11l18-8-8 18-2-8z"/></svg>',
  send: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12l16-8-6 16-3-6z"/></svg>'
};
const chk = '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path class="ck" d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>';

const notesToday = () => (D.notes || []).filter(n => dkey(n.created_at) === todayK());
function curJob() {
  const o = openE(); if (o) return job(o.project_id);
  const es = dayE(todayK()); if (es.length && job(es[es.length - 1].project_id)) return job(es[es.length - 1].project_id);
  if (lastPos) { const c = D.jobs.filter(j => j.lat != null).sort((a, b) => dist(a, lastPos) - dist(b, lastPos))[0]; if (c) return c; }
  return D.jobs[0];
}
const segRow = e => { const j = job(e.project_id); const tag = e.how === 'material' ? t('mat') : e.fixed ? t('fixed') : e.claimed ? t('claimedTag') : e.cut ? t('cutTag') : '';
  return `<li><span class="dot ${tag ? 'wa' : 'ok'}"></span><span class="grow">${esc(short(j ? j.title : ''))}<br><span class="mute">${tm(e.in_at)} ${t('to')} ${e.out_at ? tm(e.out_at) : t('open')}${e.note ? ' · ' + esc(e.note) : ''}</span></span>${tag ? `<span class="pill wa">${esc(tag)}</span>` : ''}<span class="num">${hm(hrs(e))}</span></li>`; };

/* ---------- assigned jobs: address, distance, directions, and a small map of the time zone ---------- */
const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
function navLinks(j) {
  const dest = j.lat != null ? `${j.lat},${j.lng}` : encodeURIComponent(j.address || '');
  const g = `https://www.google.com/maps/dir/?api=1&destination=${dest}`;
  const a = `https://maps.apple.com/?daddr=${dest}`;
  const w = j.lat != null ? `https://waze.com/ul?ll=${dest}&navigate=yes` : `https://waze.com/ul?q=${dest}&navigate=yes`;
  return `<div class="navbtns"><a class="btn" href="${esc(isIOS ? a : g)}" target="_blank" rel="noopener">${IC.nav}${t('go')}</a><a class="btn sec" href="${esc(isIOS ? g : a)}" target="_blank" rel="noopener">${isIOS ? 'Google Maps' : 'Apple Maps'}</a><a class="btn sec" href="${esc(w)}" target="_blank" rel="noopener">Waze</a></div>`;
}
function jobOrder() {
  const o = openE(); const list = D.jobs.slice();
  return list.sort((a, b) => (o && a.id === o.project_id ? -1 : 0) - (o && b.id === o.project_id ? -1 : 0) || (lastPos && a.lat != null && b.lat != null ? dist(a, lastPos) - dist(b, lastPos) : 0));
}
function jobCards(o) {
  if (!D.jobs.length) return '';
  const js = jobOrder();
  return `<section class="card jobs" aria-label="${esc(js.length > 1 ? t('myJobs') : t('myJob'))}"><h3>${js.length > 1 ? t('myJobs') : t('myJob')}</h3>${js.map((j, i) => {
    const here = inside(j, lastPos), counting = o && o.project_id === j.id, d = j.lat != null && lastPos ? dist(j, lastPos) : null;
    const st = j.lat == null ? `<span class="pill wa">${t('noSitePin')}</span>` : counting ? `<span class="pill ok">${t('countingHere')}</span>` : here ? `<span class="pill ok">${t('hereNow')}</span>` : d != null ? `<span class="pill">${esc(t('away2', { d: fmtD(d) }))}</span>` : `<span class="mute small">${t('noLoc')}</span>`;
    return `<div class="jobc${i ? ' more' : ''}"><div class="jobh"><span class="jpin" aria-hidden="true">${IC.pin}</span><span class="grow"><b>${esc(short(j.title))}</b><br><span class="addr">${esc(j.address || '')}</span></span></div>
      <div class="jst">${st}</div>
      ${i === 0 && j.lat != null ? `<div id="jobmap-slot" class="jmap" role="img" aria-label="${esc(t('zoneNote', { r: j.radius }))}"></div><p class="mute small">${esc(t('zoneNote', { r: j.radius }))}</p>` : ''}
      ${navLinks(j)}</div>`; }).join('')}</section>`;
}
let jmap = null, jmapEl = null, jmapFor = null, meMark = null;
function mountMap() {
  const slot = document.getElementById('jobmap-slot'); if (!slot || !window.L) return;
  const j = jobOrder()[0]; if (!j || j.lat == null) return;
  if (!jmapEl) { jmapEl = document.createElement('div'); jmapEl.className = 'jmap-in'; }
  slot.appendChild(jmapEl);
  if (!jmap) {
    jmap = L.map(jmapEl, { zoomControl: false, attributionControl: true, dragging: false, scrollWheelZoom: false, doubleClickZoom: false, touchZoom: false, keyboard: false });
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 19, attribution: '© OpenStreetMap' }).addTo(jmap);
  }
  if (jmapFor !== j.id) {
    jmap.eachLayer(l => { if (!(l instanceof L.TileLayer)) jmap.removeLayer(l); }); meMark = null;
    L.circle([j.lat, j.lng], { radius: j.radius, color: '#a24c1c', weight: 2, fillColor: '#ec9259', fillOpacity: .15 }).addTo(jmap);
    L.marker([j.lat, j.lng], { icon: L.divIcon({ className: 'jpinm', html: '<span></span>', iconSize: [22, 22] }), title: j.title }).addTo(jmap);
    jmapFor = j.id;
  }
  if (lastPos) {
    if (!meMark) meMark = L.marker([lastPos.lat, lastPos.lng], { icon: L.divIcon({ className: 'mem', html: `<span></span><b>${esc(t('youAre'))}</b>`, iconSize: [18, 18] }), title: t('youAre') }).addTo(jmap);
    else meMark.setLatLng([lastPos.lat, lastPos.lng]);
  }
  setTimeout(() => {
    jmap.invalidateSize();
    const pts = [[j.lat, j.lng]]; if (lastPos && dist(j, lastPos) < 30000) pts.push([lastPos.lat, lastPos.lng]);
    if (pts.length > 1) jmap.fitBounds(pts, { padding: [36, 36], maxZoom: 17 }); else jmap.setView([j.lat, j.lng], 16);
  }, 0);
}

function render() {
  if (!D) return;
  const o = openE(), tk = todayK(), es = dayE(tk), h = es.reduce((a, e) => a + hrs(e), 0), j = curJob();
  const ph = D.photos.filter(p => dkey(p.taken_at) === tk), stToday = D.jobs.flatMap(x => x.steps.filter(s => s.mine && s.done_at && dkey(s.done_at) === tk));
  const cut = es.filter(e => e.cut && !e.claimed && !e.fixed && !e.locked).pop();
  const pend = [...new Set(D.entries.filter(e => e.out_at).map(e => dkey(e.in_at)))].filter(k => k !== tk && !sentAt(k)).sort();
  const d = j && j.lat != null && lastPos ? dist(j, lastPos) : null, okHere = j && inside(j, lastPos);
  const sent = sentAt(tk), changedSince = sent && es.some(e => new Date(e.out_at || e.in_at) > new Date(sent));
  const wk = monday(new Date()), prevWk = new Date(wk.getTime() - 7 * 864e5);
  const weekRows = from => { const to = new Date(from.getTime() + 7 * 864e5); const ks = [...new Set(D.entries.filter(e => new Date(e.in_at) >= from && new Date(e.in_at) < to).map(e => dkey(e.in_at)))].sort();
    const tot = ks.reduce((a, k) => a + dayE(k).reduce((b, e) => b + hrs(e), 0), 0);
    return ks.length ? `<ul class="list">${ks.map(k => `<li><span class="grow">${dname(k)}${sentAt(k) ? '' : ` <span class="pill wa">${t('notSent')}</span>`}</span><span class="num">${hm(dayE(k).reduce((b, e) => b + hrs(e), 0))}</span></li>`).join('')}</ul><div class="tot"><span>${t('total')}</span><span>${hm(tot)}</span></div>` : `<p class="mute">${t('noTime')}</p>`; };

  $app.innerHTML = `
  <header class="top"><div class="row"><b>Sonec · ${esc(t('title'))}</b><button class="lnk" data-act="guide">${t('help')}</button><button class="lnk" data-act="lang" aria-label="${lang === 'es' ? 'English' : 'Español'}">${t('lang')}</button></div></header>
  <main>
    <p class="mute" style="margin:0 0 8px">${esc(t('hi', { n: firstName(D.me.name) }))}</p>
    ${!D.jobs.length ? `<div class="note wa">${t('noJobs')}</div>` : ''}
    ${gps === 'denied' ? `<div class="note wa"><b>${t('gpsOff')}</b><br>${t('gpsHow')}</div>` : ''}
    <section class="hero" aria-live="polite">
      <div style="flex:1;min-width:0">
        ${o ? `<span class="live"><i></i>${t('counting')}</span><h2>${esc(short(job(o.project_id) ? job(o.project_id).title : ''))}</h2><div class="big" id="clock">${hms(hrs(o))}</div><p class="hm">${t('since', { t: tm(o.in_at) })}${o.last_ok_at ? ' · ' + t('lastOk', { t: tm(o.last_ok_at) }) : ''}</p>`
          : `<h2>${t('notCounting')}</h2><p class="hm">${t('startsAlone')}</p>`}
        <p class="locline ${d == null ? '' : okHere ? 'ok' : 'wa'}">${IC.pin}<span>${gps === 'wait' ? t('checking') : d == null ? t('locNone') : okHere ? t('locOk', { d: fmtD(d) }) : t('locFar', { d: fmtD(d) })}</span></p>
      </div>
    </section>
    ${jobCards(o)}
    ${cut ? `<button class="note wa cutb" data-act="claim" data-id="${cut.id}">${esc(t('cutT', { t: tm(cut.out_at) }))}<br><b>${t('cutFix')}</b></button>` : ''}
    ${!o && D.jobs.length ? `<button class="btn arrive glow" data-act="arrive">${IC.pin}${t('arriveBtn')}</button>` : ''}
    <div class="tiles">
      <button class="tile ${o ? 'ok' : ''}" data-act="day"><span class="ic">${IC.clock}</span><b>${t('qTime')}</b><span class="v">${hm(h)}</span><span class="mute">${t('qTimeSee')}</span></button>
      <button class="tile ${okHere ? 'ok' : ''}" data-act="check"><span class="ic">${IC.pin}</span><b>${t('qLoc')}</b><span class="v">${d == null ? '...' : okHere ? t('qLocOk') : t('qLocFar')}</span><span class="mute">${t('qLocDo')}</span></button>
      <button class="tile" data-act="photo" ${j ? '' : 'disabled'}><span class="ic">${IC.cam}</span><b>${t('qPh')}</b><span class="v">${ph.length}</span><span class="mute">${t('qPhDo')}</span></button>
      <button class="tile" data-act="steps" ${j ? '' : 'disabled'}><span class="ic">${IC.list}</span><b>${t('qSteps')}</b><span class="v">${esc(t('qStepsToday', { n: stToday.length }))}</span><span class="mute">${t('qStepsDo')}</span></button>
    </div>
    ${D.jobs.length ? `<button class="btn sec notebtn" data-act="note">${IC.note}${t('noteBtn')}${notesToday().length ? ` <span class="pill cu">${notesToday().length}</span>` : ''}</button>` : ''}
    ${ph.length ? `<section class="card"><h3>${t('photosT')}</h3><div class="thumbs">${ph.map(p => `<span class="pic"><img data-path="${esc(p.path)}" ${urls[p.path] ? `src="${esc(urls[p.path])}"` : ''} alt="${esc(tm(p.taken_at))}">${p.ok != null ? `<span class="pdot ${p.ok ? 'ok' : 'wa'}"></span>` : ''}</span>`).join('')}</div></section>` : ''}
    ${pend.length ? `<section class="card"><h3>${t('pending')}</h3><ul class="list">${pend.map(k => `<li><span class="grow">${dname(k)}</span><span class="num">${hm(dayE(k).reduce((a, e) => a + hrs(e), 0))}</span><button class="btn sec" style="width:auto;min-height:40px" data-act="send" data-day="${k}">${t('sendDay')}</button></li>`).join('')}</ul></section>` : ''}
    <details class="card"><summary><h3>${t('myHours')}</h3></summary><p class="sub2">${t('thisWeek')}</p>${weekRows(wk)}<p class="sub2">${t('lastWeek')}</p>${weekRows(prevWk)}</details>
    <p class="mute" style="margin:12px 2px">${t('gpsBg')} ${t('locNote')}</p>
    <p class="mute" style="text-align:center"><a href="privacidad.html">${t('privacy')}</a> · <a href="terminos.html">${t('terms')}</a></p>
  </main>
  ${es.length ? `<div class="dock"><div>${o ? `<p class="dockmsg">${t('sendWait')}</p>` : sent && !changedSince ? `<p class="dockmsg ok">${t('sent')} · ${tm(sent)}</p>` : `<button class="btn glow" data-act="send" data-day="${tk}">${IC.send}${sent ? t('resend') : t('send')}</button>`}</div></div>` : ''}`;
  mountMap();
  if (sheet) openSheet(sheet, true);
}

/* ---------- sheets ---------- */
function closeSheet() { sheet = null; document.querySelector('.sheet')?.remove(); }
function openSheet(kind, keep) {
  document.querySelector('.sheet')?.remove();
  sheet = kind; const j = curJob(), o = openE(), tk = todayK();
  let body = '';
  if (kind === 'day') {
    const es = dayE(tk);
    body = `<h2>${t('myDay')}</h2>${es.length ? `<ul class="list">${es.map(segRow).join('')}</ul><div class="tot"><span>${t('total')}</span><span>${hm(es.reduce((a, e) => a + hrs(e), 0))}</span></div>` : `<p class="mute">${t('noTime')}</p>`}
      ${notesToday().length ? `<p class="sub2">${t('notesToday')}</p><ul class="list">${notesToday().map(n => `<li><span class="grow">${esc(n.body)}<br><span class="mute">${t('noteAt', { t: tm(n.created_at) })}</span></span></li>`).join('')}</ul>` : ''}
      <div class="row2" style="margin-top:12px">${o ? `<button class="btn sec" data-act="stop">${t('stopNow')}</button>` : ''}<button class="btn sec" data-act="mat">${t('material')}</button></div>`;
  } else if (kind === 'steps') {
    const jobSel = D.jobs.length > 1 ? `<label class="mute" for="sj">${t('job')}</label><select id="sj" data-act="stepjob">${D.jobs.map(x => `<option value="${x.id}" ${x.id === (sheetJob || j.id) ? 'selected' : ''}>${esc(short(x.title))}</option>`).join('')}</select>` : '';
    const jj = job(sheetJob) || j;
    body = `<h2>${t('steps')}</h2>${jobSel}<p class="mute">${t('stepsHelp')}</p>${jj.steps.length ? jj.steps.map(s => `<button class="step" role="checkbox" aria-checked="${!!s.done}" data-act="step" data-id="${s.id}" ${s.done && !s.mine ? 'disabled' : ''}><span class="bx">${s.done ? chk : ''}</span><span class="grow"><span class="nm">${esc(s.title)}</span>${s.done ? `<br><span class="mute">${s.mine ? t('byYou') : t('doneOther')}</span>` : ''}</span></button>`).join('') : `<p class="mute">${t('noSteps')}</p>`}`;
  } else if (kind === 'mat') {
    const now = new Date(), hh = d => String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0');
    body = `<h2>${t('matT')}</h2><p class="mute">${t('matHelp')}</p><form id="matf"><label for="mj">${t('job')}</label><select id="mj" name="j">${D.jobs.map(x => `<option value="${x.id}" ${x.id === j.id ? 'selected' : ''}>${esc(short(x.title))}</option>`).join('')}</select>
      <div class="row2"><div><label for="ma">${t('from')}</label><input id="ma" name="a" type="time" required value="${hh(new Date(now - 36e5))}"></div><div><label for="mb">${t('until')}</label><input id="mb" name="b" type="time" required value="${hh(now)}"></div></div>
      <label for="mn">${t('noteL')}</label><input id="mn" name="n" maxlength="200"><div class="row2" style="margin-top:14px"><button type="button" class="btn sec" data-act="close">${t('cancel')}</button><button class="btn">${t('save')}</button></div></form>`;
  } else if (kind === 'photo') {
    const jobSel = D.jobs.length > 1 ? `<label for="pj">${t('phFor')}</label><select id="pj" data-act="phjob">${D.jobs.map(x => `<option value="${x.id}" ${x.id === (photoJob || j.id) ? 'selected' : ''}>${esc(short(x.title))}</option>`).join('')}</select>` : '';
    body = `<h2>${t('phT')}</h2>${jobSel}<div class="phbtns"><button class="btn" data-act="cam">${IC.cam}${t('phTake')}</button><button class="btn sec" data-act="gallery">${t('phPick')}</button></div><p class="mute">${t('phMax')}</p>`;
  } else if (kind === 'note') {
    const mine = notesToday();
    body = `<h2>${t('noteT')}</h2><p class="mute">${t('noteHelp')}</p><form id="notef">${D.jobs.length > 1 ? `<label for="nj">${t('job')}</label><select id="nj" name="j">${D.jobs.map(x => `<option value="${x.id}" ${x.id === j.id ? 'selected' : ''}>${esc(short(x.title))}</option>`).join('')}</select>` : `<input type="hidden" name="j" value="${j.id}">`}
      <div class="chips" role="group">${t('noteQuick').map(q => `<button type="button" class="chip" data-act="quick" data-q="${esc(q)}">${esc(q)}</button>`).join('')}</div>
      <label for="nt" class="sr">${t('noteT')}</label><textarea id="nt" name="t" rows="4" maxlength="500" placeholder="${esc(t('notePh'))}"></textarea>
      <button class="btn" style="margin-top:12px">${t('noteSend')}</button></form>
      ${mine.length ? `<p class="sub2">${t('notesToday')}</p><ul class="list">${mine.map(n => `<li><span class="grow">${esc(n.body)}<br><span class="mute">${t('noteAt', { t: tm(n.created_at) })}</span></span></li>`).join('')}</ul>` : ''}`;
  } else if (kind === 'guide') {
    const row = (ic, n, txt) => `<li class="gstep"><span class="gnum">${n}</span><span class="gic">${ic}</span><span>${esc(txt)}</span></li>`;
    body = `<h2>${t('gT')}</h2><p class="mute">${t('gSub')}</p><ol class="guide">${row(IC.pin, 1, t('g1'))}${row(IC.clock, 2, t('g2'))}${row(IC.cam, 3, t('g3'))}${row(IC.send, 4, t('g4'))}</ol>
      ${watching ? '' : `<p class="note wa">${t('gLoc')}</p>`}<p class="mute">${t('gSave')}</p><button class="btn glow" data-act="gogo">${watching ? t('gOk') : t('gGo')}</button>`;
  } else if (kind.startsWith('claim:')) {
    const e = D.entries.find(x => x.id === kind.slice(6)); if (!e) return closeSheet();
    const hh = d => String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0');
    body = `<h2>${t('claimT')}</h2><p class="mute">${esc(t('cutT', { t: tm(e.out_at) }))} ${t('claimHelp')}</p><form id="claimf" data-id="${e.id}"><label for="ct">${t('claimT')}</label><input id="ct" name="t" type="time" required value="${hh(new Date())}"><div class="row2" style="margin-top:14px"><button type="button" class="btn sec" data-act="close">${t('cancel')}</button><button class="btn">${t('save')}</button></div></form>`;
  }
  const el = document.createElement('div'); el.className = 'sheet'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true');
  el.innerHTML = `<div>${body}${kind === 'guide' ? '' : `<button class="btn sec" style="margin-top:10px" data-act="close">${t('close')}</button>`}</div>`;
  document.body.append(el);
  if (!keep) (el.querySelector('[data-act=cam], textarea') || el.querySelector('button,select,input'))?.focus();
}
let sheetJob = null, photoJob = null;

/* ---------- photos ---------- */
const picker = document.getElementById('picker');
async function shrink(file) {
  const img = await createImageBitmap(file).catch(() => null);
  if (!img) throw new Error('img');
  const k = Math.min(1, 1400 / Math.max(img.width, img.height)), c = document.createElement('canvas');
  c.width = Math.round(img.width * k); c.height = Math.round(img.height * k);
  c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
  return await new Promise((res, rej) => c.toBlob(b => b ? res(b) : rej(new Error('img')), 'image/jpeg', 0.8));
}
const cam = document.getElementById('cam');
async function onFiles(input) {
  const files = [...input.files]; input.value = '';
  const j = job(photoJob) || curJob(); if (!j || !files.length) return;
  closeSheet();
  for (const f of files) {
    if (D.photos.filter(p => dkey(p.taken_at) === todayK()).length >= 8) { toast(t('maxPh')); break; }
    toast(t('saving'));
    try {
      const [blob, p] = await Promise.all([shrink(f), oneFix()]);
      const { data, error } = await sb.functions.invoke('crew-files', { body: { tok, action: 'upload', project: j.id } });
      if (error || !data || !data.path) throw new Error((data && data.error) || 'upload');
      const up = await sb.storage.from('photos').uploadToSignedUrl(data.path, data.token, blob, { contentType: 'image/jpeg' });
      if (up.error) throw up.error;
      const r = await rpc('crew_photo', { pid: j.id, p: data.path, la: p ? p.lat : null, lo: p ? p.lng : null, acc: p ? p.acc : null });
      urls[data.path] = URL.createObjectURL(blob);
      D.photos.push({ id: r.id, project_id: j.id, path: data.path, taken_at: new Date().toISOString(), ok: r.ok });
      toast(r.ok === false ? t('photoFar') : t('photoOk'));
      render();
    } catch (e) { const m = errMsg(e); if (m === 'invalid') return showInvalid(); toast(/too_many/.test(String(e && e.message)) ? t('maxPh') : t('photoErr')); }
  }
}
picker.addEventListener('change', () => onFiles(picker));
cam.addEventListener('change', () => onFiles(cam));

/* ---------- actions ---------- */
async function guarded(el, fn) { if (busy) return; busy = true; el && el.classList.add('busy'); try { await fn(); } catch (e) { fail(e); } finally { busy = false; el && el.classList.remove('busy'); } }
document.addEventListener('click', e => {
  const b = e.target.closest('[data-act]'); if (!b) { if (e.target.classList.contains('sheet')) closeSheet(); return; }
  const a = b.dataset.act;
  if (a === 'lang') { lang = lang === 'es' ? 'en' : 'es'; try { localStorage.setItem('sonec-crew-lang', lang); } catch (_) {} document.documentElement.lang = lang; render(); return; }
  if (a === 'close') return closeSheet();
  if (a === 'guide') return openSheet('guide');
  if (a === 'gogo') { try { localStorage.setItem(GKEY, '1'); } catch (_) {} closeSheet(); if (!watching) startWatch(); return; }
  if (a === 'day' || a === 'mat') return openSheet(a);
  if (a === 'steps') { sheetJob = null; return openSheet('steps'); }
  if (a === 'claim') return openSheet('claim:' + b.dataset.id);
  if (a === 'photo') { photoJob = null; return openSheet('photo'); }
  if (a === 'cam') return cam.click();
  if (a === 'gallery') return picker.click();
  if (a === 'note') return openSheet('note');
  if (a === 'quick') { const ta = document.getElementById('nt'); if (ta) { ta.value = (ta.value ? ta.value.trim() + '. ' : '') + b.dataset.q + ': '; ta.focus(); } return; }
  if (a === 'arrive' || a === 'check') return guarded(b, async () => { await ping(true); });
  if (a === 'stop') { if (!confirm(t('stopQ'))) return; return guarded(b, async () => { await rpc('crew_leave'); closeSheet(); toast(t('stopped')); await load(); }); }
  if (a === 'send') return guarded(b, async () => { await rpc('crew_send', { d: b.dataset.day }); toast(t('sentT')); await load(); });
  if (a === 'step') return guarded(b, async () => {
    const jj = job(sheetJob) || curJob(), s = jj.steps.find(x => x.id === b.dataset.id), on = !s.done;
    await rpc('crew_step', { sid: s.id, done: on });
    s.done = on; s.mine = on; s.done_at = on ? new Date().toISOString() : null;
    toast(on ? t('stepOn') : t('stepOff')); render();
    const nb = document.querySelector(`.step[data-id="${s.id}"]`); if (nb && on) { nb.classList.add('pop'); nb.focus(); }
  });
});
document.addEventListener('change', e => { if (e.target.dataset.act === 'stepjob') { sheetJob = e.target.value; openSheet('steps', true); } if (e.target.dataset.act === 'phjob') photoJob = e.target.value; });
document.addEventListener('keydown', e => { if (e.key === 'Escape' && sheet) closeSheet(); });
document.addEventListener('submit', e => {
  e.preventDefault(); const f = e.target, fd = new FormData(f);
  const at = v => { const [h, m] = String(v).split(':').map(Number), d = new Date(); d.setHours(h, m, 0, 0); return d; };
  if (f.id === 'matf') return guarded(f, async () => {
    const a = at(fd.get('a')), b = at(fd.get('b'));
    await rpc('crew_material', { pid: fd.get('j'), a: a.toISOString(), b: b.toISOString(), txt: fd.get('n') || '' });
    closeSheet(); toast(t('matSaved')); await load();
  });
  if (f.id === 'notef') { const txt = String(fd.get('t') || '').trim(); if (!txt) { toast(t('noteEmpty')); document.getElementById('nt')?.focus(); return; }
    return guarded(f, async () => { await rpc('crew_note', { pid: fd.get('j') || null, txt }); closeSheet(); toast(t('noteSent')); await load(); }); }
  if (f.id === 'claimf') return guarded(f, async () => {
    const e2 = D.entries.find(x => x.id === f.dataset.id), x = at(fd.get('t'));
    if (e2 && x < new Date(e2.in_at)) x.setDate(x.getDate() + 1);
    await rpc('crew_claim', { eid: f.dataset.id, t: x.toISOString() });
    closeSheet(); toast(t('claimed')); await load();
  });
});

document.documentElement.lang = lang;
if (!sb || tok.length < 20) showInvalid();
else { $app.innerHTML = '<main><div class="skel"></div></main>'; load().then(() => { if (!D) return; let seen = null; try { seen = localStorage.getItem(GKEY); } catch (_) {} if (seen) startWatch(); else openSheet('guide'); }); }
window.addEventListener('online', () => D && load());
})();
