{
const S = SONEC, t = S.t, esc = S.esc, money = S.money, fdate = S.fdate, $ = q => document.querySelector(q), app = $('#app');
const STATUSES = ['estimate_sent', 'estimate_accepted', 'progress', 'done'];
const stOf = p => STATUSES.includes(p.status) ? p.status : (p.status === 'paused' ? 'progress' : 'estimate_sent');
let pfilter = 'all', creating = false, leads = [], lastEmail = '', view = 'boot', B = [], cur = null, ctab = 'dash', settings = {}, busy = false, err = '', loginMode = 'pin';
S.setLang(S.L);

/* ---------- small builders ---------- */
const fld = (tb, r, f, type = 'text', cls = '') => `<input class="${cls}" type="${type}" data-t="${tb}" data-id="${r.id ?? ''}" data-f="${f}" value="${esc(r[f] ?? '')}"${type === 'number' ? ' step="any" inputmode="decimal" min="0"' : ''} aria-label="${esc(t('f_' + f))}">`;
const sel = (tb, r, f, opts, cls = '') => `<select class="${cls}" data-t="${tb}" data-id="${r.id}" data-f="${f}" aria-label="${esc(t('f_' + f))}">${opts.map(([v, l]) => `<option value="${esc(v)}"${String(r[f]) === String(v) ? ' selected' : ''}>${esc(l)}</option>`).join('')}</select>`;
const chk = (tb, r, f, label) => `<input type="checkbox" class="chk" data-t="${tb}" data-id="${r.id}" data-f="${f}"${r[f] ? ' checked' : ''} aria-label="${esc(label)}">`;
const del = (tb, id) => `<button class="ico x" data-del="${tb}:${id}" aria-label="${t('delete')}" title="${t('delete')}">✕</button>`;
const kindOf = name => /mano|labor|obra|subcontrat|trabajador|crew|worker/i.test(name || '') ? 'lab' : /material/i.test(name || '') ? 'mat' : 'oth';
const budOpts = () => { const o = cur.budget.map(b => [b.id, b.category || '·']), has = k => cur.budget.some(b => kindOf(b.category) === k);
  return [...o, ...(has('mat') ? [] : [['__mat', t('mat')]]), ...(has('lab') ? [] : [['__lab', t('lab')]]), ['', t('noCat')]]; };
const budOptsRow = () => [['', t('noCat')], ...cur.budget.map(b => [b.id, b.category || '·'])];
const catName = id => cur.budget.find(b => b.id === id)?.category || t('noCat');
const pct = () => { const v = +settings.share_pct; return isFinite(v) && settings.share_pct !== null && settings.share_pct !== undefined && settings.share_pct !== '' ? v : 10; };
const shareOf = c => { const s = c.sub * pct() / 100, r = c.tot > 0 ? Math.min(1, Math.max(0, c.paid / c.tot)) : 0; return { s, earned: s * r, pending: s - s * r, after: (c.profit || 0) - s }; };
const kinds = () => [['mat', t('materials')], ['lab', t('labor')]];
const kpi = (l, v, cls = '', e = '') => `<div class="kpi ${cls}"><small>${l}</small><b>${money(v)}</b>${e ? `<em>${e}</em>` : ''}</div>`;
/* ---------- UI v2: compact summaries (no cents), dropdown menus ---------- */
Object.assign(SONEC.T.es, { setEmpty: 'Sin llenar', setOn: 'Activados', setOff: 'Apagados', setNA: 'No disponible', setConnected: 'Conectado', setNotConnected: 'Sin conectar', setPending: 'Pendiente', setAlerts: 'Avisos y app', setPayGroup: 'Pagos con tarjeta', setAutoSave: 'Se guarda solo al salir del campo.', payNotSaved: 'No se guardó el pago. Revisa tu conexión e intenta otra vez.' });
Object.assign(SONEC.T.en, { setEmpty: 'Not set', setOn: 'On', setOff: 'Off', setNA: 'Not available', setConnected: 'Connected', setNotConnected: 'Not connected', setPending: 'Pending', setAlerts: 'Alerts and app', setPayGroup: 'Card payments', setAutoSave: 'Saves when you leave the field.', payNotSaved: 'The payment was not saved. Check your connection and try again.' });
Object.assign(SONEC.T.es, { testBadge: 'PRUEBA', testToggle: 'Proyecto de prueba', testHint: 'No es un cliente de verdad: no cuenta en los totales, Mi negocio, impuestos ni comisión.', testBanner: 'Proyecto de prueba: úsalo para probar. No cuenta en ningún total.', spT: 'Material y mano de obra', spSub: 'Lo del estimado, lo que el cliente ya pagó y lo que tú ya gastaste.', spEstd: 'Estimado', spIn: 'Cobrado', spOut: 'Gastado', spLeft: 'Cobrado menos gastado', spOther: 'Otros gastos', spNoSplit: '{a} cobrado sin separar (pagos de antes).', noBudget: 'sin presupuesto', sendRcpt: 'Mandar', seeRcpt: 'Ver', sendRcptT: 'Mandar recibo', rcptMaking: 'Preparando el recibo…', srPdf: 'Mandar el PDF', srPdfSub: 'Elige WhatsApp, correo o mensajes en tu teléfono', srWa: 'WhatsApp a {n}', srSms: 'Texto a {p}', srMail: 'Correo a {e}', srLinkSub: 'Con el link para ver y bajar su recibo', srDl: 'Bajar el PDF', srDlSub: 'Para adjuntarlo tú', srMailSubj: 'Recibo de pago {no}', srNoContact: 'Agrega el teléfono o correo del cliente para mandarle el recibo.', srAfterSub: 'PDF o link por WhatsApp, texto o correo', waRcpt: 'Hola {n}, aquí está tu recibo de pago de {a}. Lo puedes ver y bajar aquí: {l}', tdT: 'Pendientes de hoy', tdOk: 'Todo al día', tdOkSub: 'No hay nada pendiente en tus proyectos.', ckNow: 'Ahora', afStep: '{s}: terminado', afPay: 'Pago de {a} guardado', afPhoto: 'Subir foto de esto', afPhotoSub: 'El cliente la ve en su portal', afPhotoText: 'Terminamos: {s}.', afWa: 'Avisarle a {n} por WhatsApp', afWaSub: 'El mensaje ya va escrito con su link', afNoPhone: 'Agrega el teléfono del cliente para avisarle por WhatsApp.', afDone: 'Listo', waStep: 'Hola {n}, terminamos: {s}. Puedes ver las fotos y el avance aquí: {l}', waPay: 'Hola {n}, recibimos tu pago de {a}. ¡Gracias! Tu recibo y el avance están aquí: {l}', client: 'Cliente', qaExpense: 'Anotar gasto o recibo', qaExpenseSub: 'Material, mano de obra u otro', payAll: 'Todo', stageN: 'Etapa {n}', paidOf: 'Pagado {a} de {b}', stillDue: 'Falta {a}', paidFull: 'Pagado completo', logPayBtn: 'Registrar pago', mat: 'Material', lab: 'Mano de obra', noSplit: 'Sin separar', doneEdit: 'Listo', noMs: 'Todavía no hay etapas de pago.', logOtherPay: 'Registrar otro pago', half: 'La mitad', payMethod: '¿Cómo pagó?', whereGoes: '¿A dónde va el dinero?', spEst: 'Según el estimado ({p}% material)', spMat: 'Todo material', spLab: 'Todo mano de obra', spCustom: 'Yo lo divido', savePay: 'Guardar pago', savingPay: 'Guardando y creando el recibo…', willBeFull: 'Con esto la etapa queda pagada completa.', willBePart: 'Pago parcial: faltarán {a} de esta etapa.', payOkRcpt: 'Pago guardado. El recibo quedó guardado en el historial.', saveErr: 'No se pudo guardar. Revisa la conexión e inténtalo otra vez.', tgDash: 'Resumen', tgMoney: 'Dinero', tgWork: 'Obra', tgDocs: 'Docs', tgMsgs: 'Mensajes', tgClient: 'Cliente', ts_estimate: 'Estimado', ts_pays: 'Pagos', ts_money: 'Gastos', ts_changes: 'Cambios', ts_progress: 'Avance', ts_materials: 'Materiales', sharePortal: 'Compartir', copyLink: 'Copiar enlace del portal', sendWa: 'Mandar por WhatsApp', sendSms: 'Mandar por texto', sendMail: 'Mandar por correo', openPortal: 'Ver como el cliente', addContact: 'Agregar teléfono o correo', noEstYet: 'Sin estimado todavía', uiContact: 'Contactar', uiMore: 'Más opciones', uiSummary: 'Resumen', uiNeeds: 'Próximos pasos', uiAddExpense: '+ Registrar gasto', uiAddPay: '+ Registrar pago', uiCompanyData: 'Datos de la empresa y comisión' });
Object.assign(SONEC.T.en, { testBadge: 'TEST', testToggle: 'Test project', testHint: 'Not a real client: it does not count in totals, Mi negocio, taxes or commission.', testBanner: 'Test project: use it to try things out. It does not count in any total.', spT: 'Materials and labor', spSub: 'From the estimate, what the client has paid and what you have spent.', spEstd: 'Estimate', spIn: 'Collected', spOut: 'Spent', spLeft: 'Collected minus spent', spOther: 'Other expenses', spNoSplit: '{a} collected not split (older payments).', noBudget: 'no budget', sendRcpt: 'Send', seeRcpt: 'View', sendRcptT: 'Send receipt', rcptMaking: 'Preparing the receipt…', srPdf: 'Send the PDF', srPdfSub: 'Pick WhatsApp, email or messages on your phone', srWa: 'WhatsApp {n}', srSms: 'Text {p}', srMail: 'Email {e}', srLinkSub: 'With the link to view and download their receipt', srDl: 'Download the PDF', srDlSub: 'To attach it yourself', srMailSubj: 'Payment receipt {no}', srNoContact: 'Add the client phone or email to send the receipt.', srAfterSub: 'PDF or link by WhatsApp, text or email', waRcpt: 'Hi {n}, here is your receipt for your payment of {a}. View and download it here: {l}', tdT: 'To do today', tdOk: 'All caught up', tdOkSub: 'Nothing pending on your projects.', ckNow: 'Now', afStep: '{s}: done', afPay: 'Payment of {a} saved', afPhoto: 'Post a photo of this', afPhotoSub: 'The client sees it in their portal', afPhotoText: 'Done: {s}.', afWa: 'Let {n} know on WhatsApp', afWaSub: 'The message is ready with their link', afNoPhone: 'Add the client phone to message them on WhatsApp.', afDone: 'Done', waStep: 'Hi {n}, we finished: {s}. See the photos and progress here: {l}', waPay: 'Hi {n}, we received your payment of {a}. Thank you! Your receipt and progress are here: {l}', client: 'Client', qaExpense: 'Log expense or receipt', qaExpenseSub: 'Materials, labor or other', payAll: 'All', stageN: 'Stage {n}', paidOf: 'Paid {a} of {b}', stillDue: '{a} left', paidFull: 'Paid in full', logPayBtn: 'Log payment', mat: 'Materials', lab: 'Labor', noSplit: 'Not split', doneEdit: 'Done', noMs: 'No payment stages yet.', logOtherPay: 'Log another payment', half: 'Half', payMethod: 'How did they pay?', whereGoes: 'Where does the money go?', spEst: 'Like the estimate ({p}% materials)', spMat: 'All materials', spLab: 'All labor', spCustom: 'I will split it', savePay: 'Save payment', savingPay: 'Saving and making the receipt…', willBeFull: 'This pays the stage in full.', willBePart: 'Partial payment: {a} of this stage will still be due.', payOkRcpt: 'Payment saved. The receipt is saved in the history.', saveErr: 'Could not save. Check the connection and try again.', tgDash: 'Overview', tgMoney: 'Money', tgWork: 'Work', tgDocs: 'Docs', tgMsgs: 'Messages', tgClient: 'Client', ts_estimate: 'Estimate', ts_pays: 'Payments', ts_money: 'Expenses', ts_changes: 'Changes', ts_progress: 'Progress', ts_materials: 'Materials', sharePortal: 'Share', copyLink: 'Copy portal link', sendWa: 'Send by WhatsApp', sendSms: 'Send by text', sendMail: 'Send by email', openPortal: 'See it as the client', addContact: 'Add phone or email', noEstYet: 'No estimate yet', uiContact: 'Contact', uiMore: 'More options', uiSummary: 'Summary', uiNeeds: 'Next steps', uiAddExpense: '+ Log expense', uiAddPay: '+ Log payment', uiCompanyData: 'Company details and commission' });
Object.assign(SONEC.T.es, { ts_money: 'Tus gastos', ts_changes: 'Extras', xIntro: 'Aquí anotas lo que tú pagas: material, trabajadores, renta de equipo. Lo que el cliente te paga va en {p}, y el trabajo extra que el cliente aprueba va en {x}.', xIn: 'Cobrado', xOut: 'Gastado', xLeft: 'Te queda', xSplit: 'Ver por material y mano de obra', xAdd: 'Anotar un gasto', xAddSub: 'Toma foto del recibo y se llena solo', xNewT: 'Nuevo gasto', xPhoto: 'Foto del recibo (opcional)', xWhat: '¿Qué compraste o pagaste?', xWhatPh: 'Ej. Drywall en Home Depot', xKind: 'Tipo', xMore: 'Más detalles (tienda, material comprado)', xSave: 'Guardar gasto', xList: 'Lo que has gastado', xNone: 'Todavía no anotas gastos en este proyecto.', xBud: 'Presupuesto por tipo (opcional)', xBudSub: 'Solo si quieres un tope de gasto por tipo.' });
Object.assign(SONEC.T.en, { ts_money: 'Your costs', ts_changes: 'Extras', xIntro: 'Log what you pay here: materials, workers, equipment rental. What the client pays you goes in {p}, and extra work the client approves goes in {x}.', xIn: 'Collected', xOut: 'Spent', xLeft: 'You keep', xSplit: 'See materials and labor', xAdd: 'Log a cost', xAddSub: 'Snap the receipt and it fills itself', xNewT: 'New cost', xPhoto: 'Receipt photo (optional)', xWhat: 'What did you buy or pay for?', xWhatPh: 'E.g. Drywall at Home Depot', xKind: 'Type', xMore: 'More details (store, material bought)', xSave: 'Save cost', xList: 'What you have spent', xNone: 'No costs logged on this project yet.', xBud: 'Budget by type (optional)', xBudSub: 'Only if you want a spending cap per type.' });
const m0 = n => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(Math.round(+n || 0));
const stat = (l, v, cls = '', e = '', at = '') => `<div class="st ${cls}"><small>${l}</small><b${at}>${m0(v)}</b>${e ? `<em>${e}</em>` : ''}</div>`;
const line = (l, v, cls = '', e = '') => `<div class="ln ${cls}"><span>${l}${e ? ` <em>${e}</em>` : ''}</span><b>${m0(v)}</b></div>`;
const shareFold = (sh, k = 'share') => `<details class="fold"${fo(k)}><summary><span>${t('share')} ${pct()}%</span><b>${m0(sh.s)}</b></summary><div class="lns">${line(t('shareEarned'), sh.earned, 'pos')}${line(t('sharePending'), sh.pending)}${line(t('profitAfter'), sh.after, sh.after < 0 ? 'neg' : '')}</div></details>`;
const OPENF = new Set(), fo = k => ` data-fold="${k}"${OPENF.has(k) ? ' open' : ''}`;
document.addEventListener('toggle', e => { const d = e.target; if (d && d.dataset && d.dataset.fold) d.open ? OPENF.add(d.dataset.fold) : OPENF.delete(d.dataset.fold); }, true);
const menu = (label, items, cls = '') => items ? `<details class="menu ${cls}"><summary class="btn2">${label}</summary><div class="pop">${items}</div></details>` : '';
document.addEventListener('toggle', e => { const d = e.target; if (!d.matches || !d.matches('details.menu') || !d.open) return; d.classList.remove('r'); const r = d.querySelector('.pop').getBoundingClientRect(); if (r.right > innerWidth - 8) d.classList.add('r'); }, true);
document.addEventListener('click', e => { document.querySelectorAll('details.menu[open]').forEach(d => { if (!d.contains(e.target) || e.target.closest('.pop a, .pop button')) d.open = false; }); });
const showInstall = () => { try { if (localStorage.getItem('sonec-noinstall')) return false; } catch (_) {} return /iPhone|iPad|iPod/.test(navigator.userAgent) && !(navigator.standalone || matchMedia('(display-mode: standalone)').matches); };
const unseen = b => b.comments.filter(c => c.author === 'client' && !c.seen).length;
const setDot = s => { const d = $('#savedot'); if (d) d.textContent = s; };
const fail = e => { console.error(e); if (!/fetch|network/i.test(e.message || '') && API.logError) API.logError(e.message || e, e.stack || ''); S.toast(navigator.onLine === false || offline ? t('offlineSave') : /fetch|network/i.test(e.message || '') ? t('saveFail') : t('error') + ': ' + (e.message || e)); };

/* ---------- screens ---------- */
function setup() { return `<div class="lock"><div class="box">${S.MARK('l')}<h1>${t('setupT')}</h1><p>${t('setupS')}</p></div></div>`; }
function login() {
  const legal = `<p class="legal" style="margin-top:14px;font-size:13px;opacity:.75"><a href="${S.L === 'en' ? 'privacy.html' : 'privacidad.html'}" target="_blank" rel="noopener">${S.L === 'en' ? 'Privacy' : 'Privacidad'}</a> · <a href="${S.L === 'en' ? 'terms.html' : 'terminos.html'}" target="_blank" rel="noopener">${S.L === 'en' ? 'Terms' : 'Términos'}</a></p>
  <div style="margin-top:16px">${S.langSeg()}</div>`;
  if (loginMode === 'pin') return `<div class="lock"><form class="box" id="pinf">${S.MARK('l')}<h1>${t('loginT')}</h1><p>${t('pinS')}</p>
  <input id="pin" class="pin" type="password" inputmode="numeric" pattern="[0-9]*" maxlength="6" autocomplete="off" placeholder="••••••" aria-label="${t('pinL')}"${busy ? ' disabled' : ''}>
  <div class="err" role="alert">${esc(err)}</div><button class="primary" type="submit"${busy ? ' disabled aria-busy="true"' : ''}>${busy ? t('pinBusy') : t('login')}</button>
  <button type="button" class="back" data-loginmode="email">${t('useEmail')}</button>${legal}</form></div>`;
  return `<div class="lock"><form class="box" id="loginf">${S.MARK('l')}<h1>${t('loginT')}</h1><p>${t('loginS')}</p>
  <input id="em" type="email" value="${esc(lastEmail)}" autocomplete="username" placeholder="${t('email')}" aria-label="${t('email')}" style="letter-spacing:0;font-size:17px;text-align:start">
  <input id="pw" type="password" autocomplete="current-password" placeholder="${t('password')}" aria-label="${t('password')}" style="letter-spacing:0;font-size:17px;text-align:start">
  <div class="err" role="alert">${esc(err)}</div><button class="primary" type="submit"${busy ? ' disabled' : ''}>${busy ? t('loading') : t('login')}</button>
  <button type="button" class="back" data-loginmode="pin">${t('usePin')}</button>${legal}</form></div>`;
}
const offBar = () => !offline && refreshing ? `<div class="offbar fresh" role="status">${t('refreshing')}</div>` : offline ? `<div class="offbar" role="status">${t('offline').replace('{t}', new Date(offline).toLocaleString(S.L === 'en' ? 'en-US' : 'es-MX', { weekday: 'short', hour: 'numeric', minute: '2-digit' }))}</div>` : '';
const topbar = () => offBar() + S.header(`<span id="savedot" class="savedot" aria-live="polite"></span>`, `<span class="role">${esc(settings.contact_name || settings.company || t('contractor'))}</span>`);

const ICO = {
  home: '<path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
  leads: '<path d="M16 19v-1a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v1"/><circle cx="9" cy="7" r="4"/><path d="M19 8v6M22 11h-6"/>',
  biz: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
  team: '<path d="M12 21s-6-5.3-6-10a6 6 0 0 1 12 0c0 4.7-6 10-6 10z"/><circle cx="12" cy="11" r="2.2"/>',
  settings: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>'
};
const openLeads = () => leads.filter(l => ['new', 'contacted', 'quoted'].includes(l.status));
function appnav() {
  const nl = openLeads(), hot = nl.filter(l => l.status === 'new' || isStale(l)).length, on = view === 'project' ? 'home' : view;
  const it = (k, label, badge) => `<button data-nav="${k}" class="${on === k ? 'on' : ''}"${on === k ? ' aria-current="page"' : ''}><svg viewBox="0 0 24 24" aria-hidden="true">${ICO[k]}</svg><span>${label}</span>${badge ? `<b class="nbadge" aria-label="${badge}">${badge}</b>` : ''}</button>`;
  return `<nav class="appnav" aria-label="${t('navMain')}">${it('home', t('projects'))}${it('leads', t('navLeads'), hot)}${it('biz', t('bizBtn'))}${S.team ? it('team', S.team.navLabel()) : ''}${it('settings', t('navSettings'))}</nav>`;
}
function home() {
  const shown = B.filter(b => pfilter === 'all' || stOf(b.project) === pfilter);
  const cs = shown.map(b => S.calc(b)), real = (c, i) => !shown[i].project.is_test, sum = k => cs.reduce((a, c, i) => real(c, i) ? a + (c[k] || 0) : a, 0);
  const count = s => B.filter(b => stOf(b.project) === s).length;
  const today = S.today(), lim = new Date(Date.now() + 14 * 864e5).toISOString().slice(0, 10);
  const up = B.flatMap(b => b.steps.filter(s => !s.done && s.due_date && s.due_date <= lim).map(s => ({ ...s, pt: b.project.title, late: s.due_date < today }))).sort((a, b) => a.due_date.localeCompare(b.due_date));
  const nl = openLeads(), nNew = nl.filter(l => l.status === 'new').length, nStale = nl.filter(isStale).length;
  const nVis = nl.filter(l => l.visit_at && Date.parse(l.visit_at) > Date.now() && Date.parse(l.visit_at) < Date.now() + 7 * 864e5).length;
  const leadBits = [nNew && t('hNew').replace('{x}', nNew), nStale && t('hStale').replace('{x}', nStale), nVis && t('hVisits').replace('{x}', nVis)].filter(Boolean);
  return topbar() + `<main class="withnav"><div class="wrap">
  <div class="secthead"><h1>${t('projects')}</h1>${creating ? '' : `<button class="primary" data-newp>${t('newProject')}</button>`}</div>
  ${creating ? newForm() : ''}
  ${B.length && !creating ? todayCard() : ''}
  ${B.length && !creating && window.SonecQuick ? SonecQuick.home() : ''}
  ${leadBits.length ? `<button class="leadban${nStale ? ' hot' : ''}" data-nav="leads"><span class="lb-ico" aria-hidden="true"><svg viewBox="0 0 24 24">${ICO.leads}</svg></span><span><b>${t('hLeadsT')}</b><small>${leadBits.join(' · ')}</small></span><span aria-hidden="true" class="lb-go">›</span></button>` : ''}
  <div class="homegrid">${B.length ? `<details class="card fold moneyfold"${fo('hm')}><summary><span class="mf"><small>${t('receivable')}</small><b>${m0(sum('bal'))}</b></span><span class="mf"><small>${t('profit')}</small><b class="${sum('profit') < 0 ? 'neg' : 'pos'}">${m0(sum('profit'))}</b></span></summary><div class="lns">${line(t('contracts'), sum('tot'))}${line(t('collected'), sum('paid'))}${line(t('spent'), sum('spent'))}</div>${(() => { const sh = cs.filter(real).map(shareOf), tot = k => sh.reduce((x, y) => x + y[k], 0); return shareFold({ s: tot('s'), earned: tot('earned'), pending: tot('pending'), after: tot('after') }); })()}</details>` : ''}</div>
  ${B.length ? `<div class="filters" role="group" aria-label="${t('status')}">${['all', ...STATUSES].map(s => `<button data-pf="${s}" class="${pfilter === s ? 'on' : ''}" aria-pressed="${pfilter === s}">${s === 'all' ? t('all') : t('st_' + s)} <span class="cnt">${s === 'all' ? B.length : count(s)}</span></button>`).join('')}</div>` : ''}
  <div class="plist">${shown.length ? '' : (B.length ? `<p class="sub">${t('noneInStatus')}</p>` : '')}${shown.map((b, i) => { const c = cs[i], u = unseen(b); return `<button class="pcard" data-open="${b.project.id}">${u ? `<span class="badge" title="${t('unread')}">${u}</span>` : ''}
    <span class="who2">${esc(b.project.client_name || '·')}${(() => { const n = b.project.client_group ? B.filter(x => x.project.client_group === b.project.client_group).length : 0; return n > 1 ? ` · ${n} ${t('projects').toLowerCase()}` : ''; })()}</span><h3>${esc(b.project.title || t('project'))}</h3><span class="pill st-${stOf(b.project)}">${t('st_' + stOf(b.project))}</span>${b.project.is_test ? `<span class="pill testpill">${t('testBadge')}</span>` : ''}
    <div class="bar"><i style="width:${c.pct}%"></i></div><small class="pc-line"><span>${c.pct}% ${t('done')}</span>${c.tot ? `<span>${t('receivable')} <b>${m0(c.bal)}</b></span>` : `<span>${t('noEstYet')}</span>`}</small></button>`; }).join('')}</div>
  ${B.length ? '' : `<div class="card empty"><p class="sub">${t('none')}</p><button class="btn2" data-sample>${t('sampleProject')}</button></div>`}
  </div></main>` + appnav();
}

// ---- Lo que sigue (proyecto) y Pendientes de hoy (inicio): misma logica, S.todo en shared.js ----
const NXI = { msg: '<path d="M4 5h16v11H8l-4 4z"/>', sign: '<path d="M4 20h4L19 9l-4-4L4 16z"/>', co: '<path d="M12 5v14M5 12h14"/>', pay: '<rect x="3" y="6" width="18" height="12" rx="2"/><circle cx="12" cy="12" r="2.5"/>', step: '<circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/>', est: '<path d="M6 3h9l4 4v14H6z"/><path d="M9 12h7M9 16h5"/>', done: '<path d="m6 12 4 4 8-9"/>' };
const NXORD = { msg: 0, co: 1, sign: 2, pay: 3, step: 4, est: 5 };
let TODAY = [];
function todayCard() {
  TODAY = B.flatMap(b => S.todo(b, 'owner').filter(x => !x.ok && (x.k !== 'step' || x.late)).map(x => ({ ...x, b }))).sort((a, b) => NXORD[a.k] - NXORD[b.k]);
  if (!TODAY.length) return `<section class="card todo ok"><span class="nx-ico k-done" aria-hidden="true"><svg viewBox="0 0 24 24">${NXI.done}</svg></span><div><b>${t('tdOk')}</b><small>${t('tdOkSub')}</small></div></section>`;
  return `<section class="card todo"><h2>${t('tdT')} <span class="cnt">${TODAY.length}</span></h2>${TODAY.slice(0, 6).map((x, i) => `<button class="tdrow" data-td="${i}"><span class="nx-ico k-${x.k}${x.late ? ' late' : ''}" aria-hidden="true"><svg viewBox="0 0 24 24">${NXI[x.k]}</svg></span><span class="td-t"><b>${esc(x.txt)}</b><small>${esc(x.b.project.client_name || x.b.project.title)}${x.sub ? ' · ' + esc(x.sub) : ''}</small></span><span class="td-go" aria-hidden="true">›</span></button>`).join('')}${TODAY.length > 6 ? `<p class="sub">+${TODAY.length - 6}</p>` : ''}</section>`;
}
function nextCard() {
  const L = S.todo(cur, 'owner'), x = L[0];
  if (x.ok) return `<section class="card nxcard ok"><span class="nx-ico k-done" aria-hidden="true"><svg viewBox="0 0 24 24">${NXI.done}</svg></span><div><b>${esc(x.txt)}</b><small>${esc(x.sub)}</small></div></section>`;
  return `<section class="card nxcard"><small class="nx-lab">${t('nxT')}</small><div class="nx-main"><span class="nx-ico k-${x.k}${x.late ? ' late' : ''}" aria-hidden="true"><svg viewBox="0 0 24 24">${NXI[x.k]}</svg></span><div><b>${esc(x.txt)}</b>${x.sub ? `<small>${esc(x.sub)}</small>` : ''}</div></div><button class="primary nx-btn" data-nx="0">${esc(x.btn)}</button>
  ${L.slice(1, 3).map((y, i) => `<button class="nx-more" data-nx="${i + 1}"><span class="nx-ico sm k-${y.k}" aria-hidden="true"><svg viewBox="0 0 24 24">${NXI[y.k]}</svg></span><span>${esc(y.txt)}</span><span aria-hidden="true">›</span></button>`).join('')}</section>`;
}
function runTodo(x, b) {
  if (!x || !x.go) return;
  if (b && (!cur || cur.project.id !== b.project.id || view !== 'project')) { ctab = x.go.tab || 'dash'; openProject(b.project.id); }
  else { ctab = x.go.tab || ctab; render(); scrollTo(0, 0); }
  if (x.go.act === 'pay') return paySheet(x.go.id || null);
  if (x.go.act === 'step') return stepDone(x.go.id);
  if (window.SonecQuick) SonecQuick.focus(x.go.sel || '');
}
// ---- Terminar un paso, y despues: foto y avisar al cliente ----
async function stepDone(id, done = true) {
  const st = cur.steps.find(s => s.id === id); if (!st) return;
  const prev = !!st.done; st.done = done; render();
  try { await API.update('steps', id, { done }); } catch (er) { st.done = prev; render(); return fail(er); }
  if (done) afterSheet('step', st);
}
function waLink(p, text) {
  const d = (p.client_phone || '').replace(/\D/g, ''), ph = d.length === 10 ? '1' + d : d;
  return ph ? `https://wa.me/${ph}?text=${encodeURIComponent(text)}` : '';
}
function afterSheet(kind, data) {
  const p = cur.project, who = (p.client_name || '').replace(/\s*\(.*\)\s*$/, '').split(' ')[0] || '', link = clientLink(p);
  const msg = kind === 'step' ? t('waStep').replace('{n}', who).replace('{s}', data.title || '').replace('{l}', link) : t('waPay').replace('{n}', who).replace('{a}', m0(data.amount)).replace('{l}', link);
  const wa = waLink(p, msg.replace(/\s+,/, ','));
  const el = document.createElement('div'); el.className = 'insheet aftsheet'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-labelledby', 'af-h');
  el.innerHTML = `<div class="in-box"><div class="af-ok" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="m6 12 4 4 8-9"/></svg></div><h2 id="af-h">${esc(kind === 'step' ? t('afStep').replace('{s}', data.title || '') : t('afPay').replace('{a}', m0(data.amount)))}</h2>
    <div class="af-acts">${kind === 'step' ? `<button class="bigact" data-af="photo"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/></svg><span><b>${t('afPhoto')}</b><small>${t('afPhotoSub')}</small></span></button>` : ''}
    ${kind === 'pay' ? `<button class="bigact pay" data-af="rcpt"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12l16-8-6 16-3-7z"/></svg><span><b>${t('sendRcptT')}</b><small>${t('srAfterSub')}</small></span></button>` : ''}
    ${wa ? `<a class="bigact wa" href="${esc(wa)}" target="_blank" rel="noopener" data-af="wa"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20l1.4-4A8 8 0 1 1 8 18.6z"/></svg><span><b>${t('afWa').replace('{n}', esc(who || t('client')))}</b><small>${t('afWaSub')}</small></span></a>` : `<p class="sub">${t('afNoPhone')}</p>`}</div>
    <div class="in-acts"><button class="btn2" data-af="close">${t('afDone')}</button></div></div>`;
  const close = () => { el.classList.add('out'); setTimeout(() => el.remove(), 180); };
  el.addEventListener('click', e => { const b = e.target.closest('[data-af]'); if (e.target === el) return close(); if (!b) return;
    if (b.dataset.af === 'photo') { close(); ctab = 'progress'; render(); setTimeout(() => { const n = $('#nu'); if (n) { n.value = t('afPhotoText').replace('{s}', data.title || ''); n.scrollIntoView({ block: 'center' }); n.focus({ preventScroll: true }); } const f = $('#nuf'); if (f) f.closest('label').classList.add('qhit'); }, 80); }
    else if (b.dataset.af === 'rcpt') { close(); sendRcpt(data.id); }
    else close(); });
  el.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
  document.body.appendChild(el); setTimeout(() => { const f = el.querySelector('.bigact'); f && f.focus(); }, 60);
}
function leadsView() {
  const all = openLeads();
  return topbar() + `<main class="withnav"><div class="wrap"><div class="secthead"><h1>${t('navLeadsT')}</h1></div>
  ${all.length ? leadsCard() : `<div class="card empty"><svg viewBox="0 0 24 24" class="eico" aria-hidden="true">${ICO.leads}</svg><p><b>${t('noLeadsT')}</b></p><p class="sub">${t('noLeadsS')}</p></div>`}
  </div></main>` + appnav();
}
let setOpen = null; // Ajustes: fila abierta (null = la lista)
const setFields = [['company', 'company'], ['contact_name', 'cname'], ['phone', 'phone'], ['whatsapp', ''], ['email', 'email'], ['share_pct', 'sharePct']];
function settingsView() {
  const page = inner => topbar() + `<main class="withnav ed"><div class="wrap">${inner}</div></main>` + appnav();
  if (setOpen) return page(setDetail(setOpen));
  const lab = k => k ? t(k) : 'WhatsApp';
  const val = f => f === 'share_pct' ? pct() + '%' : (settings[f] ? esc(settings[f]) : `<span class="setnone">${t('setEmpty')}</span>`);
  const row = (k, label, v, cls = '') => `<button class="setrow ${cls}" data-setopen="${k}"><span>${label}</span><em>${v}</em><i class="chev" aria-hidden="true"></i></button>`;
  const phoneV = pushSt === 'on' ? t('setOn') : pushSt === 'unsupported' ? t('setNA') : t('setOff');
  const stV = stripeSt === null ? '' : stripeSt.error || !stripeSt.account ? t('setNotConnected') : stripeSt.charges_enabled ? `<span class="setok">${t('setConnected')}</span>` : t('setPending');
  const off = window.Insights && window.Insights.isOff && window.Insights.isOff();
  return page(`<div class="secthead"><h1>${t('navSettings')}</h1></div>
  <h2 class="setgh">${t('uiCompanyData')}</h2><div class="setlist">${setFields.map(([f, k]) => row('f:' + f, lab(k), val(f))).join('')}</div>
  <h2 class="setgh">${t('setPhone')}</h2><div class="setlist">${row('phone', t('setAlerts'), phoneV)}</div>
  <h2 class="setgh">${t('setPayGroup')}</h2><div class="setlist">${row('stripe', 'Stripe', stV)}</div>
  <h2 class="setgh">${t('privT')}</h2><div class="setlist"><label class="setrow toggle-row"><span>${t('privUsage')}<small class="sub">${t('privUsageS')}</small></span><input type="checkbox" id="usageon" ${off ? '' : 'checked'}></label>
    <a class="setrow" href="${S.L === 'en' ? 'privacy.html' : 'privacidad.html'}" target="_blank" rel="noopener"><span>${S.L === 'en' ? 'Privacy' : 'Privacidad'}</span><em></em><i class="chev" aria-hidden="true"></i></a>
    <a class="setrow" href="${S.L === 'en' ? 'terms.html' : 'terminos.html'}" target="_blank" rel="noopener"><span>${S.L === 'en' ? 'Terms' : 'Términos'}</span><em></em><i class="chev" aria-hidden="true"></i></a></div>
  <h2 class="setgh">${t('setMore')}</h2><div class="setlist"><button class="setrow" data-sample><span>${t('sampleProject')}</span><em></em><i class="chev" aria-hidden="true"></i></button></div>
  <div class="setout"><button data-logout>${t('logout')}</button></div>`);
}
function setDetail(k) {
  const back = `<button class="btn2 setback" data-setback><span aria-hidden="true">‹ </span>${t('navSettings')}</button>`;
  let title = '', body = '';
  if (k.startsWith('f:')) {
    const f = k.slice(2), item = setFields.find(x => x[0] === f); if (!item) { setOpen = null; return ''; }
    title = item[1] ? t(item[1]) : 'WhatsApp';
    body = `<section class="card"><label>${title}${f === 'share_pct' ? fld('settings', { ...settings, share_pct: pct() }, 'share_pct', 'number') : fld('settings', settings, f, f === 'phone' || f === 'whatsapp' ? 'tel' : f === 'email' ? 'email' : 'text')}</label>
      <p class="hint">${f === 'share_pct' ? t('shareHint') : t('setAutoSave')}</p></section>`;
  } else if (k === 'phone') {
    title = t('setPhone');
    body = `<section class="card">${pushSt === 'on' ? `<p class="okline">✓ ${t('pushIsOn')}</p>` : pushSt === 'unsupported' ? `<p class="sub">${t('pushNo')}</p>` : `<p class="sub">${t('pushS')}</p><div class="acts"><button class="primary" data-push>${t('pushOn')}</button></div>`}
    ${S.canInstall && S.canInstall() ? `<div class="inst"><img src="icon-180.png" alt="" width="44" height="44"><div><b>${t('inT')}</b><p class="sub" style="margin:2px 0 6px">${t(/iPhone|iPad/.test(navigator.userAgent) ? 'inSAdmin' : 'inS')}</p><button class="btn2" data-inshow>${t('inHow')}</button></div></div>` : ''}
    <button class="btn2" data-pwa-install hidden>${t('installApp')}</button></section>`;
  } else if (k === 'stripe') {
    title = t('stT');
    body = `<section class="card" id="stripe"><h2>${t('stT')}${stripeSt && stripeSt.live === false ? `<span class="sttest">${t('stTest')}</span>` : ''}</h2><p class="sub">${t('stS')}</p>
    ${stripeSt === null ? `<p class="sub">${t('stLoading')}</p>` : stripeSt.error ? `<p class="sub">${t('stOff')}</p>` : !stripeSt.account ? `<div class="acts"><button class="primary" data-stripe="onboard">${t('stConnect')}</button></div>` : stripeSt.charges_enabled ? `<p class="stline ok">✓ ${t('stOn')}</p>${stripeSt.payouts_enabled ? '' : `<p class="stline wait">${t('stNoPayout')}</p>`}<div class="acts"><a class="btn2" href="https://dashboard.stripe.com/" target="_blank" rel="noopener">${t('stOpen')}</a></div>` : `<p class="stline wait">${stripeSt.details_submitted ? t('stPending') : ''}</p><div class="acts"><button class="primary" data-stripe="onboard">${t('stContinue')}</button></div>`}
    <p class="hint">${t('stFeeNote')}</p></section>`;
  } else { setOpen = null; return ''; }
  return `<div class="setdet">${back}<h1 id="set-h" tabindex="-1">${title}</h1>${body}</div>`;
}

const fe = k => `<small class="ferr" id="err-${k}" role="alert"></small>`;
function newForm() {
  const svc = S.SERVICES.map(s => `<option value="${s}">${t('svc_' + s)}</option>`).join('');
  return `<form class="card npf" id="newpf" novalidate>
  <h2>${t('newProjectT')}</h2>
  <fieldset><legend><b>1</b>${t('npStep1')}</legend>
    <label>${t('fullName')} <i>*</i><input id="np-name" autocomplete="off" maxlength="200" placeholder="Ej. María López">${fe('name')}</label>
    <div class="grid2"><label>${t('phone1')} <i>*</i><input id="np-phone" type="tel" inputmode="tel" maxlength="40" placeholder="(801) 555-0134">${fe('phone')}</label>
    <label>${t('email')} <i>*</i><input id="np-email" type="email" inputmode="email" autocapitalize="off" maxlength="160" placeholder="nombre@gmail.com">${fe('email')}</label></div>
    <label>${t('phone2')}<input id="np-phone2" type="tel" inputmode="tel" maxlength="40"></label>
  </fieldset>
  <fieldset><legend><b>2</b>${t('npStep2')}</legend>
    <div class="grid2"><label>${t('service')}<select id="np-service">${svc}</select></label>
    <label>${t('status')}<select id="np-status">${STATUSES.map(s => `<option value="${s}">${t('st_' + s)}</option>`).join('')}</select></label></div>
    <label>${t('projAddress')}<input id="np-address" maxlength="300" autocomplete="off" placeholder="1234 E Main St, Lehi, UT"></label>
    <label>${t('ptitle')}<input id="np-title" maxlength="200" placeholder="${t('ptitleEx')}"><small class="hint" style="display:block;margin:4px 0 0">${t('titleAuto')}</small></label>
  </fieldset>
  <fieldset><legend><b>3</b>${t('npStep3')}</legend>
    <label>${t('details')}<textarea id="np-details" rows="5" maxlength="4000" placeholder="${t('detailsPh')}"></textarea><small class="hint" style="display:block;margin:4px 0 0">${t('detailsHint')}</small></label>
  </fieldset>
  <div class="npbar"><button class="btn2" type="button" data-cancelnew>${t('cancel')}</button><button class="primary" type="submit">${t('create')}</button></div>
  </form>`;
}
let visitFor = null;
const TZ = 'America/Denver';
const firstName = n => String(n || '').trim().split(/\s+/)[0] || '';
const leadSvc = l => { const k = 'svc_' + l.service; const v = t(k); return v === k ? (l.service || '') : v; };
const fdt = (iso, lang) => new Date(iso).toLocaleString(lang === 'en' ? 'en-US' : 'es-MX', { weekday: 'long', day: 'numeric', month: 'long', hour: 'numeric', minute: '2-digit', timeZone: TZ });
const localInput = iso => { const d = iso ? new Date(iso) : new Date(Date.now() + 864e5); if (!iso) d.setHours(10, 0, 0, 0); const p = n => String(n).padStart(2, '0'); return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}T${p(d.getHours())}:${p(d.getMinutes())}`; };
const daysSince = l => Math.floor((Date.now() - Date.parse(l.followed_up_at || l.created_at)) / 864e5);
const isStale = l => daysSince(l) >= 3 && !(l.visit_at && Date.parse(l.visit_at) > Date.now() - 864e5);
function gcal(l) {
  const z = d => d.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
  const st = new Date(l.visit_at), en = new Date(st.getTime() + 3600e3);
  const det = [l.phone && 'Tel: ' + l.phone, l.email && 'Email: ' + l.email, leadSvc(l), l.message, l.visit_note, location.href.split('#')[0]].filter(Boolean).join('\n');
  const q = new URLSearchParams({ action: 'TEMPLATE', text: (S.L === 'en' ? 'Estimate visit: ' : 'Visita de estimado: ') + l.name, dates: z(st) + '/' + z(en), details: det, location: l.city || '', ctz: TZ });
  if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(l.email || '')) q.set('add', l.email);
  return 'https://calendar.google.com/calendar/render?' + q.toString();
}
function leadText(l, kind) {
  const en = l.lang === 'en', n = firstName(l.name), svc = leadSvc(l).toLowerCase(), me = firstName(settings.contact_name) || 'Victor', co = settings.company || 'Grupo Sonec';
  if (kind === 'visit') return en
    ? `Hi ${n}, this is ${me} from ${co}. Confirming our visit for your estimate on ${fdt(l.visit_at, 'en')}. If anything changes, just reply to this message.`
    : `Hola ${n}, soy ${me} de ${co}. Le confirmo la visita para su estimado el ${fdt(l.visit_at, 'es')}. Si algo cambia, me avisa por este medio.`;
  return en
    ? `Hi ${n}, this is ${me} from ${co}. Following up on the ${svc || 'project'} estimate you asked for. Would you like us to come by and see the project this week?`
    : `Hola ${n}, soy ${me} de ${co}. Le escribo por el estimado${svc ? ' de ' + svc : ''} que nos pidió. ¿Le gustaría que pasemos a ver el proyecto esta semana?`;
}
function contactLead(l, text) {
  const d = (l.phone || '').replace(/\D/g, ''), wa = d.length === 10 ? '1' + d : d;
  if (wa) window.open(`https://wa.me/${wa}?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
  else if (l.email) location.href = `mailto:${l.email}?subject=${encodeURIComponent(settings.company || 'Grupo Sonec')}&body=${encodeURIComponent(text)}`;
}
function leadsCard() {
  const open = leads.filter(l => ['new', 'contacted', 'quoted'].includes(l.status));
  if (!open.length) return '';
  const qOpen = open.filter(l => l.status === 'quoted').reduce((a, l) => a + (+l.quote_amount || 0), 0);
  const now = Date.now(), rank = l => l.visit_at && Date.parse(l.visit_at) > now - 864e5 ? 0 : isStale(l) ? 1 : 2;
  open.sort((x, y) => rank(x) - rank(y) || (rank(x) === 0 ? Date.parse(x.visit_at) - Date.parse(y.visit_at) : Date.parse(y.created_at) - Date.parse(x.created_at)));
  return `<div class="card"><h2>${t('leads')} <span class="badge">${open.filter(l => l.status === 'new').length || ''}</span></h2><p class="sub">${t('leadsSub')}${qOpen ? ` · <b>${t('lOpenQuoted')}: ${money(qOpen)}</b>` : ''}</p>
  ${open.map(l => { const tel = (l.phone || '').replace(/[^\d+]/g, ''), wa = tel.replace(/\D/g, ''), stale = isStale(l), up = l.visit_at && Date.parse(l.visit_at) > now - 864e5;
    return `<div class="co${stale ? ' stale' : ''}"><div class="top2"><b>${esc(l.name)}</b><span class="pill ${l.status === 'new' ? 'pending' : 'paid'} ls-${l.status}">${t('lead_' + l.status)}</span></div>
    <small class="sub">${fdate(l.created_at)}${l.service ? ' · ' + esc(leadSvc(l)) : ''}${l.city ? ' · ' + esc(l.city) : ''} · ${l.lang === 'en' ? 'English' : 'Español'}</small>
    ${up ? `<p class="visit"><b>${t('visitOn')}</b> ${esc(fdt(l.visit_at, S.L))}${l.visit_note ? ' · ' + esc(l.visit_note) : ''}</p>` : ''}
    ${stale ? `<p class="staleMsg">${t('staleMsg').replace('{d}', daysSince(l))}</p>` : ''}
    ${l.message ? `<p style="margin:6px 0 0;white-space:pre-wrap">${esc(l.message)}</p>` : ''}
    <details class="ledit"${l.notes || l.status === 'quoted' ? ' open' : ''}><summary>${t(l.status === 'quoted' ? 'lQuoteNotes' : 'lNotes')}</summary><div class="lgrid">
      ${l.status === 'quoted' ? `<label>${t('lQuote')}<input type="number" min="0" step="1" inputmode="decimal" data-t="leads" data-id="${l.id}" data-f="quote_amount" value="${l.quote_amount ?? ''}"></label>` : ''}
      <label class="full">${t('lNotes')}<textarea rows="2" maxlength="4000" placeholder="${t('lNotesPh')}" data-t="leads" data-id="${l.id}" data-f="notes">${esc(l.notes || '')}</textarea></label>
    </div></details>
    ${visitFor === l.id ? `<form id="visitf" class="visitf" data-id="${l.id}"><label>${t('visitWhen')}<input id="vf-at" type="datetime-local" required value="${localInput(l.visit_at)}"></label><label>${t('visitNote')} <small>(${t('optional')})</small><input id="vf-note" maxlength="200" value="${esc(l.visit_note || '')}" placeholder="${t('visitNotePh')}"></label><div class="acts"><button class="primary" type="submit">${t('visitSave')}</button><button class="btn2" type="button" data-visitcancel>${t('cancel')}</button>${l.visit_at ? `<button class="btn2" type="button" data-visitdel="${l.id}">${t('visitDel')}</button>` : ''}</div></form>` : ''}
    <div class="acts">${stale && (wa || l.email) ? `<button class="primary" data-follow="${l.id}">${t('followBtn')}</button>` : ''}${up ? `<a class="btn2" href="${esc(gcal(l))}" target="_blank" rel="noopener">${t('visitCal')}</a>${wa || l.email ? `<button class="btn2" data-visitmsg="${l.id}">${t('visitTell')}</button>` : ''}` : ''}
    ${menu(t('uiContact') + ' ▾', (l.phone ? `<a href="tel:${esc(tel)}">${t('call')} · ${esc(l.phone)}</a><a href="https://wa.me/${wa.length === 10 ? '1' + wa : wa}" target="_blank" rel="noopener">WhatsApp</a>` : '') + (l.email ? `<a href="mailto:${esc(l.email)}">${t('mail')} · ${esc(l.email)}</a>` : ''))}
    <button class="${stale ? 'btn2' : 'primary'}" data-leadp="${l.id}">${t('leadToProject')}</button>
    ${menu('<span aria-hidden="true">⋯</span><span class="sr">' + t('uiMore') + '</span>', `<button data-visit="${l.id}">${up ? t('visitChange') : t('visitBtn')}</button>${l.status === 'new' ? `<button data-leadst="${l.id}:contacted">${t('lead_contacted')}</button>` : ''}${l.status !== 'quoted' ? `<button data-leadst="${l.id}:quoted">${t('lMarkQuoted')}</button>` : ''}<button data-leadst="${l.id}:lost">${t('lMarkLost')}</button><button data-leadst="${l.id}:archived">${t('archive')}</button>`, 'r')}</div></div>`; }).join('')}</div>`;
}
// Pestanas en dos niveles: 6 grupos arriba y, dentro de Dinero y Obra, un selector corto.
const TABGROUPS = { dash: ['dash'], moneyG: ['pays', 'money', 'changes', 'estimate'], work: ['progress', 'materials'], docs: ['docs'], messages: ['messages'], project: ['project'] };
const groupOf = k => Object.keys(TABGROUPS).find(g => TABGROUPS[g].includes(k)) || 'dash';
const lastInGroup = {};
function project() {
  const u = unseen(cur), p = cur.project;
  const tabs = { dash: cDash, project: cProj, estimate: cEst, money: cMoney, pays: cPays, changes: cChanges, progress: cProgress, materials: cMats, docs: cDocs, messages: cMsgs };
  if (!tabs[ctab]) ctab = 'dash';
  const g = groupOf(ctab); lastInGroup[g] = ctab;
  const pendCO = cur.change_orders.filter(c => c.status === 'pending').length;
  const gLabel = { dash: t('tgDash'), moneyG: t('tgMoney'), work: t('tgWork'), docs: t('tgDocs'), messages: t('tgMsgs'), project: t('tgClient') };
  const sub = TABGROUPS[g].length > 1 ? `<div class="subseg" role="group" aria-label="${esc(gLabel[g])}">${TABGROUPS[g].map(k => `<button data-ctab="${k}" aria-pressed="${ctab === k}" class="${ctab === k ? 'on' : ''}">${t('ts_' + k)}${k === 'changes' && pendCO ? `<span class="dot" aria-label="${pendCO}"></span>` : ''}</button>`).join('')}</div>` : '';
  return topbar() + `<nav class="cbar" aria-label="${t('project')}"><div class="wrap">${Object.keys(TABGROUPS).map(k => `<button data-cgroup="${k}" class="${g === k ? 'on' : ''}"${g === k ? ' aria-current="page"' : ''}>${gLabel[k]}${k === 'messages' && u ? `<span class="badge">${u}</span>` : ''}${k === 'moneyG' && pendCO ? '<span class="dot"></span>' : ''}</button>`).join('')}</div></nav>
  <main class="ed"><div class="wrap"><div class="phead"><button class="backbtn" data-home aria-label="${esc(t('back').replace(/^←\s*/, ''))}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg></button><label class="sr" for="ptitle-top">${t('ptitle')}</label><input id="ptitle-top" class="titleinp" data-t="projects" data-id="${p.id}" data-f="title" value="${esc(p.title)}" placeholder="${t('ptitleEx')}" maxlength="200"></div>
  ${p.is_test ? `<p class="testbanner">${t('testBanner')}</p>` : ''}<div class="pmeta"><label class="stlab"><span class="sr">${t('status')}</span><select class="stsel2 st-${stOf(p)}" data-t="projects" data-id="${p.id}" data-f="status">${STATUSES.map(s => `<option value="${s}"${stOf(p) === s ? ' selected' : ''}>${t('st_' + s)}</option>`).join('')}</select></label><span class="pwho"><b>${esc(p.client_name || '·')}</b>${p.address ? `<small>${esc(p.address)}</small>` : ''}</span></div>
  ${actionRow(p)}${sub}${tabs[ctab]()}</div></main>`;
}
// Una sola fila: Contactar, Compartir portal y Editar. Antes era un cuadro grande en cada pestana.
function actionRow(p) {
  const link = clientLink(p), digits = (p.client_phone || '').replace(/\D/g, ''), phone = digits.length === 10 ? '1' + digits : digits, tel = S.intl(p.client_phone);
  const msg = encodeURIComponent(t('shareMsg').replace('{n}', (p.client_name || '').replace(/\s*\(.*\)\s*$/, '').replace(/^familia\s+/i, '').split(' ')[0] || '').replace(/\s+,/, ',') + link);
  const contact = (p.client_phone ? `<a href="tel:+${tel}">${t('call')} · ${esc(p.client_phone)}</a><a href="https://wa.me/${tel}" target="_blank" rel="noopener">WhatsApp</a><a href="sms:+${tel}">${t('sms')}</a>` : '') + (p.client_email ? `<a href="mailto:${esc(p.client_email)}">${t('mail')} · ${esc(p.client_email)}</a>` : '') || `<button data-ctab="project" data-focus="client_phone">${t('addContact')}</button>`;
  const share = `<button data-copylink="${esc(link)}">${t('copyLink')}</button>${phone ? `<a href="https://wa.me/${phone}?text=${msg}" target="_blank" rel="noopener">${t('sendWa')}</a><a href="sms:+${phone}?&body=${msg}">${t('sendSms')}</a>` : ''}${p.client_email ? `<a href="mailto:${esc(p.client_email)}?subject=${encodeURIComponent((S.L === 'es' ? 'Tu proyecto con Sonec: ' : 'Your project with Sonec: ') + (p.title || ''))}&body=${msg}">${t('sendMail')}</a>` : ''}<a href="${esc(link)}" target="_blank" rel="noopener">${t('openPortal')}</a>${phone ? '' : `<small class="pophint">${t('noPhone')}</small>`}`;
  return `<div class="prow">${menu(`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/></svg>${t('uiContact')}`, contact)}${menu(`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12v7a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-7M16 6l-4-4-4 4M12 2v14"/></svg>${t('sharePortal')}`, share)}<button class="btn2 iconbtn${ctab === 'project' ? ' on' : ''}" ${ctab === 'project' ? 'data-eddone' : 'data-ctab="project" data-focus="client_name"'} aria-pressed="${ctab === 'project'}" aria-label="${ctab === 'project' ? t('edDone') : t('editClient')}" title="${ctab === 'project' ? t('edDone') : t('editClient')}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20h4L19 9l-4-4L4 16zM14 6l4 4"/></svg></button></div>`;
}
function buyForm() {
  return `<div class="card xform" id="xform"><h2>${t('xNewT')}</h2><form class="form" id="buyf" style="margin-top:12px">
  <label class="wide rcpick xphoto">${t('xPhoto')}<input id="xe-file" type="file" accept="image/*,application/pdf"><small class="sub" id="xe-read" aria-live="polite">${t('rcHint')}</small></label>
  <label class="wide">${t('xWhat')}<input id="xe-desc" type="text" placeholder="${t('xWhatPh')}"></label><label>${t('amt')}<input id="xe-amt" type="number" step="any" inputmode="decimal"></label><label>${t('date')}<input id="xe-date" type="date" value="${S.today()}"></label>
  <label class="wide">${t('xKind')}<select id="xe-cat">${budOpts().map(([v, l], i) => `<option value="${esc(v)}"${i === 0 ? ' selected' : ''}>${esc(l)}</option>`).join('')}</select></label>
  <details class="wide xmore"><summary>${t('xMore')}</summary><div class="form" style="margin-top:10px"><label>${t('store')}<input id="xe-store" type="text"></label>
  <label class="wide">${t('linkMat')}<select id="xe-mat"><option value="">${t('noMat')}</option>${cur.materials.filter(m => !m.purchased).map(m => `<option value="${m.id}">${esc(m.name)}</option>`).join('')}</select></label></div></details>
  <div class="wide xacts"><button class="primary" type="submit">${t('xSave')}</button><button class="btn2" type="button" data-xclose>${t('cancel')}</button></div></form></div>`;
}
async function readReceipt(f) {
  const out = $('#xe-read'); if (!f || !out) return;
  if (!/^image\//.test(f.type)) { out.textContent = t('rcPdf'); return; }
  if (!S.receipt) { out.textContent = ''; return; }
  out.textContent = t('rcReading');
  try {
    const r = await S.receipt.read(f, st => { out.textContent = st === 'load' ? t('rcLoading') : t('rcReading'); });
    if (!$('#xe-file') || $('#xe-file').files[0] !== f) return;
    const fill = (id, v) => { const el = $(id); if (el && v && !el.value.trim()) el.value = v; };
    fill('#xe-store', r.vendor); fill('#xe-desc', r.summary || r.vendor);
    if (r.total && !(+$('#xe-amt').value)) $('#xe-amt').value = (+r.total).toFixed(2);
    if (r.date && r.date <= S.today()) $('#xe-date').value = r.date;
    const got = [r.vendor && t('store'), r.total && t('amt'), r.date && t('date')].filter(Boolean);
    out.textContent = got.length ? t('rcDone').replace('{x}', got.join(', ').toLowerCase()) : t('rcNone');
  } catch (er) { console.warn('receipt', er); out.textContent = t('rcNone'); }
}
function catBars(c) {
  return cur.budget.map(b => { const s = c.byCat(b.id), ov = +b.amount > 0 && s > b.amount, pc = b.amount ? Math.min(100, s / b.amount * 100) : 0;
    return `<div class="cat"><div class="top2"><b>${esc(b.category)}</b><span>${+b.amount > 0 ? `${money(s)} ${t('of')} ${money(b.amount)}` : `${money(s)} · ${t('noBudget')}`}</span></div><div class="bar"><i class="${ov ? 'over' : ''}" style="width:${ov ? 100 : pc}%"></i></div>${ov ? `<small style="color:#d0503a;font-weight:600">${t('over')}: ${money(s - b.amount)}</small>` : ''}</div>`; }).join('') || `<p class="sub">${t('none')}</p>`;
}
function cDash() {
  const c = S.calc(cur);
  const banner = stOf(cur.project) === 'estimate_accepted' && !cur.documents.some(x => x.kind === 'contract' && x.status !== 'void') ? `<div class="card" style="border-color:var(--cu);display:flex;gap:12px;align-items:center;flex-wrap:wrap"><b style="flex:1 1 260px">${t('contractBanner')}</b><button class="primary" data-ctab="docs">${t('goDocs')}</button></div>` : '';
  return nextCard() + banner + reviewCard(cur.project) + `<div class="bigacts"><button class="bigact pay" data-paysheet="${(c.ms.find(m => m.st === 'next' || m.st === 'partial') || {}).id || ''}"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="6" width="18" height="12" rx="2"/><circle cx="12" cy="12" r="2.5"/></svg><span><b>${t('logPayBtn')}</b><small>${c.bal > 0 ? t('stillDue').replace('{a}', m0(c.bal)) : t('paidFull')}</small></span></button><button class="bigact exp" data-goexp><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3h12v18l-3-2-3 2-3-2-3 2z"/><path d="M9 8h6M9 12h6"/></svg><span><b>${t('qaExpense')}</b><small>${t('qaExpenseSub')}</small></span></button></div>
  ${S.team ? S.team.projectCard(cur.project) : ''}<section class="card sum"><div class="sts">${stat(t('receivable'), c.bal, '', '', ' data-bal')}${stat(t('profit'), c.profit, c.profit < 0 ? 'neg' : 'pos')}</div><div class="lns">${line(t('contract'), c.tot)}${line(t('collected'), c.paid)}${line(t('budget'), c.bud)}${line(t('spent'), c.spent, '', (c.bud ? Math.round(c.spent / c.bud * 100) : 0) + '%')}${line(t('left'), c.left, c.left < 0 ? 'neg' : '')}</div>${shareFold(shareOf(c), 'share-p')}</section>
  <div class="cols"><div class="card"><h2>${t('byCat')}</h2>${catBars(c)}</div><div class="card"><h2>${t('recent')}</h2>${expSorted().slice(0, 6).map(e => `<div class="mat"><div><b>${esc(e.description)}</b><small>${fdate(e.spent_on)} · ${esc(e.vendor)} · ${esc(catName(e.budget_id))}</small></div><span class="n">${money(e.amount)}</span></div>`).join('') || `<p class="sub">${t('none')}</p>`}</div></div>`;
}
const expSorted = () => cur.expenses.slice().sort((a, b) => String(b.spent_on).localeCompare(String(a.spent_on)));

// ---- Material y mano de obra en un solo lugar: lo del estimado, lo cobrado al cliente y lo gastado ----
function splitCard() {
  const it = cur.items || [], est = { mat: 0, lab: 0 }, inn = { mat: 0, lab: 0 }, out = { mat: 0, lab: 0, oth: 0 };
  it.forEach(i => { const v = (+i.qty || 0) * (+i.price || 0); if (i.kind === 'lab') est.lab += v; else est.mat += v; });
  (cur.change_orders || []).filter(x => x.status === 'approved').forEach(x => { if (x.kind === 'lab') est.lab += +x.amount || 0; else est.mat += +x.amount || 0; });
  cur.payments.forEach(x => { inn.mat += +x.material_amount || 0; inn.lab += +x.labor_amount || 0; });
  const noSplit = Math.max(0, cur.payments.reduce((a, x) => a + (+x.amount || 0), 0) - inn.mat - inn.lab);
  cur.expenses.forEach(e => { const b = cur.budget.find(x => x.id === e.budget_id); out[kindOf(b && b.category)] += +e.amount || 0; });
  const row = (k, lab, sw) => { const left = inn[k] - out[k], pc = est[k] ? Math.min(100, out[k] / est[k] * 100) : 0;
    return `<div class="sp-row"><div class="sp-h"><span class="${sw}"></span><b>${lab}</b></div>
    <div class="sp-n"><div><small>${t('spEstd')}</small><b>${m0(est[k])}</b></div><div><small>${t('spIn')}</small><b class="pos">${m0(inn[k])}</b></div><div><small>${t('spOut')}</small><b class="neg2">${m0(out[k])}</b></div></div>
    <div class="sp-bar" role="img" aria-label="${Math.round(pc)}%"><i style="width:${pc}%"></i></div><small class="sp-left">${t('spLeft')}: <b class="${left < 0 ? 'neg' : ''}">${m0(left)}</b></small></div>`; };
  return `<section class="card splitc"><h2>${t('spT')}</h2><p class="sub">${t('spSub')}</p>${row('mat', t('mat'), 'sw-mat')}${row('lab', t('lab'), 'sw-lab')}
  ${out.oth ? `<p class="sp-extra">${t('spOther')}: <b>${m0(out.oth)}</b></p>` : ''}${noSplit > 0.5 ? `<p class="sp-extra">${t('spNoSplit').replace('{a}', m0(noSplit))}</p>` : ''}</section>`;
}
let expOpen = false, expEdit = false; // Tus gastos: formulario abierto, lista en modo editar
function cMoney() {
  const c = S.calc(cur), left = c.paid - c.spent;
  const intro = `<p class="xintro">${t('xIntro').replace('{p}', `<button class="linkbtn" data-ctab="pays">${t('ts_pays')}</button>`).replace('{x}', `<button class="linkbtn" data-ctab="changes">${t('ts_changes')}</button>`)}</p>`;
  const nums = `<section class="card xsum"><div class="xnums"><div><small>${t('xIn')}</small><b class="pos">${m0(c.paid)}</b></div><div><small>${t('xOut')}</small><b class="neg2">${m0(c.spent)}</b></div><div><small>${t('xLeft')}</small><b class="${left < 0 ? 'neg' : ''}">${m0(left)}</b></div></div>
    <details class="xfold"><summary>${t('xSplit')}</summary>${splitCard().replace('<section class="card splitc">', '<div class="splitc">').replace(/<\/section>\s*$/, '</div>')}</details></section>`;
  const add = expOpen ? buyForm() : `<button class="bigact exp xadd" data-xopen><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/></svg><span><b>${t('xAdd')}</b><small>${t('xAddSub')}</small></span></button>`;
  const list = expSorted();
  const rows = expEdit
    ? list.map(e => `<div class="row r-exp2">${fld('expenses', e, 'spent_on', 'date', 'dt')}${fld('expenses', e, 'description', 'text', 'ds')}${sel('expenses', e, 'budget_id', budOptsRow(), 'cs')}${fld('expenses', e, 'vendor', 'text', 'st')}${fld('expenses', e, 'amount', 'number', 'am')}${e.receipt ? `<button class="btn2 rc" data-rcv="${esc(e.receipt)}">${t('viewReceipt')}</button>` : `<button class="btn2 rc" data-rc="${e.id}">${t('addReceipt')}</button>`}${del('expenses', e.id)}</div>`).join('')
    : list.map(e => `<div class="xrow"><div class="xr-main"><b>${esc(e.description || catName(e.budget_id))}</b><small>${fdate(e.spent_on)}${e.vendor ? ' · ' + esc(e.vendor) : ''} · ${esc(catName(e.budget_id))}</small></div><b class="xr-amt">${m0(e.amount)}</b>${e.receipt ? `<button class="btn2 sm" data-rcv="${esc(e.receipt)}">${t('viewReceipt')}</button>` : ''}</div>`).join('');
  const listCard = `<div class="card"><div class="xlh"><h2>${t('xList')}</h2>${list.length ? `<button class="btn2 sm" data-xedit>${expEdit ? t('doneEdit') : t('edit')}</button>` : ''}</div>
    ${rows || `<p class="sub">${t('xNone')}</p>`}</div>`;
  const budget = `<details class="card xbud"><summary><b>${t('xBud')}</b><small class="sub">${t('xBudSub')}</small></summary><p class="sub" style="margin-top:10px">${money(c.spent)} ${t('of')} ${money(c.bud)} · ${t('left')}: <b>${money(c.left)}</b></p>
  ${sorted('budget').map(b => `<div class="row r-bud">${fld('budget', b, 'category', 'text', 'ct')}${fld('budget', b, 'amount', 'number', 'am')}<span class="spent">${money(c.byCat(b.id))}</span>${del('budget', b.id)}</div>`).join('')}<button class="add" data-add="budget">${t('addCat')}</button></details>`;
  return intro + nums + add + listCard + budget;
}
const sorted = tb => cur[tb].slice().sort((a, b) => (a.sort || 0) - (b.sort || 0));
const paySorted = () => cur.payments.slice().sort((a, b) => String(a.paid_on).localeCompare(String(b.paid_on)) || String(a.created_at).localeCompare(String(b.created_at)));
const pshort = () => String(cur.project.id).replace(/-/g, '').slice(0, 4).toUpperCase();
/* invoice for a scheduled payment, receipt for a payment received */
async function billDoc(type, id) {
  const c = S.calc(cur), snap = S.docs.snapshot(cur, settings, docLang || S.L);
  if (type === 'invoice') {
    const i = c.ms.findIndex(m => m.id === id), m = c.ms[i]; if (!m) return;
    snap.inv = { type, no: `${pshort()}-${i + 1}`, label: m.label || t('invoiceBtn'), amount: +m.amount || 0, covered: m.covered || 0, date: S.today(), due: null, paidToDate: c.paid };
  } else {
    const ps = paySorted(), i = ps.findIndex(x => x.id === id), x = ps[i]; if (!x) return;
    const upTo = ps.slice(0, i + 1).reduce((a, y) => a + (+y.amount || 0), 0);
    snap.inv = { type, no: `R-${pshort()}-${i + 1}`, label: x.note || '', amount: +x.amount || 0, date: x.paid_on || S.today(), paidToDate: upTo };
  }
  await S.docs.download('invoice', snap); S.toast(t('docMade'));
}
// ---- Pagos: calendario con colores, pago completo o parcial, a donde va el dinero y recibo guardado ----
let msEdit = false, stepEdit = false;
/* Editar datos (pestaña Cliente y proyecto): copia de cómo estaba al entrar, para poder deshacer con Cancelar */
const EDF = ['client_name', 'client_phone', 'client_phone2', 'client_email', 'title', 'status', 'service', 'address', 'start_date', 'end_date', 'details', 'is_test', 'site_lat', 'site_lng', 'site_radius'];
let editSnap = null, editFrom = 'dash', lastSave = Promise.resolve();
const snapOf = p => { const o = { id: p.id }; EDF.forEach(k => o[k] = p[k] ?? null); return o; };
const editDiff = () => !editSnap || !cur ? {} : EDF.reduce((o, k) => { if ((cur.project[k] ?? null) !== editSnap[k]) o[k] = editSnap[k]; return o; }, {});
async function leaveEdit(undo) {
  // Cancel: put back whatever is half typed, so leaving the screen never saves it
  const fa = document.activeElement; if (undo && fa && fa.dataset && fa.dataset.f && 'defaultValue' in fa) { if (fa.type === 'checkbox') fa.checked = fa.defaultChecked; else fa.value = fa.defaultValue; }
  if (!undo) { document.activeElement && document.activeElement.blur && document.activeElement.blur(); await new Promise(r => setTimeout(r, 30)); }
  await lastSave.catch(() => {});
  const patch = undo ? editDiff() : {};
  if (undo && Object.keys(patch).length) {
    try { const row = await API.update('projects', cur.project.id, patch); Object.assign(cur.project, row || patch); S.toast(t('edUndone')); }
    catch (x) { fail(x); return; }
  } else if (!undo) S.toast(t('saved') + ' ✓');
  editSnap = null; const to = editFrom && editFrom !== 'project' ? editFrom : 'dash';
  S.vt(() => { ctab = to; render(); scrollTo(0, 0); });
}
const PAYM = ['Zelle', 'Efectivo', 'Cheque', 'Transferencia', 'Tarjeta', 'Otro'];
const PAYM_EN = { Efectivo: 'Cash', Cheque: 'Check', Transferencia: 'Bank transfer', Tarjeta: 'Card', Otro: 'Other' };
const payM = m => S.L === 'en' ? (PAYM_EN[m] || m) : m;
function estMix() { // parte de material segun el estimado (0 a 1)
  const it = cur.items || []; let lab = 0, mat = 0;
  it.forEach(i => { const v = (+i.qty || 0) * (+i.price || 0); if (i.kind === 'lab') lab += v; else mat += v; });
  return lab + mat > 0 ? mat / (lab + mat) : 0.5;
}
function cPays() {
  const c = S.calc(cur), pays = paySorted(), pct = c.tot > 0 ? Math.min(100, Math.round(c.paid / c.tot * 100)) : 0;
  const matIn = pays.reduce((a, x) => a + (+x.material_amount || 0), 0), labIn = pays.reduce((a, x) => a + (+x.labor_amount || 0), 0), noSplit = Math.max(0, c.paid - matIn - labIn);
  const ico = { paid: '<path d="m6 12 4 4 8-9"/>', partial: '<path d="M12 4a8 8 0 1 0 8 8h-8z"/>', next: '<path d="M12 7v5l3 2"/><circle cx="12" cy="12" r="8"/>', later: '<circle cx="12" cy="12" r="8"/>' };
  const card = (m, i) => `<div class="mscard st-${m.st}"><div class="msc-top"><span class="msc-ico" aria-hidden="true"><svg viewBox="0 0 24 24">${ico[m.st]}</svg></span><div class="msc-t"><b>${esc(m.label || t('stageN').replace('{n}', i + 1))}</b><span class="msc-pill">${t('ms_' + m.st)}</span></div><span class="msc-amt">${m0(m.amount)}</span></div>
    ${m.st === 'partial' ? `<div class="msc-bar" role="img" aria-label="${Math.round(m.covered / m.amount * 100)}%"><i style="width:${Math.round(m.covered / m.amount * 100)}%"></i></div><p class="msc-line">${t('paidOf').replace('{a}', m0(m.covered)).replace('{b}', m0(m.amount))} · <b>${t('stillDue').replace('{a}', m0(m.left))}</b></p>` : ''}
    ${m.st === 'paid' ? `<p class="msc-line">${t('paidFull')}</p>` : ''}
    ${m.pays.length ? `<p class="msc-pays">${m.pays.map(x => `${fdate(x.paid_on)} · ${m0(x.amount)}${x.method ? ' · ' + esc(payM(x.method)) : ''}`).join('<br>')}</p>` : ''}
    ${m.st !== 'paid' ? `<div class="msc-acts"><button class="${m.st === 'next' || m.st === 'partial' ? 'primary' : 'btn2'}" data-paysheet="${m.id}">${t('logPayBtn')}</button><button class="btn2" data-inv="${m.id}">${t('invoiceBtn')}</button></div>` : ''}</div>`;
  return `<section class="paysum"><div class="ps-row"><div><small>${t('collected')}</small><b class="ps-in">${m0(c.paid)}</b></div><div class="ps-r"><small>${t('receivable')}</small><b class="ps-due" data-bal>${m0(c.bal)}</b></div></div>
    <div class="ps-bar" role="img" aria-label="${pct}% ${t('collected')}"><i style="width:${pct}%"></i></div><p class="ps-of">${pct}% ${t('of')} ${m0(c.tot)}</p>
    ${c.paid ? `<div class="ps-split"><span class="sw-mat"></span>${t('mat')} <b>${m0(matIn)}</b><span class="sw-lab"></span>${t('lab')} <b>${m0(labIn)}</b>${noSplit > 0.5 ? `<span class="sw-no"></span>${t('noSplit')} <b>${m0(noSplit)}</b>` : ''}</div>` : ''}</section>
  <div class="card"><div class="cardhead"><h2>${t('schedule')}</h2><button class="btn2 sm" data-msedit aria-pressed="${msEdit}">${msEdit ? t('doneEdit') : t('edit')}</button></div>
    ${msEdit ? `<p class="sub">${t('msHint')} ${t('scheduleTotal')}: <b>${money(c.msTotal)}</b> · ${t('contract')}: <b>${money(c.tot)}</b></p>${c.ms.map(m => `<div class="row r-ms wi">${fld('milestones', m, 'label', 'text', 'lb2')}${fld('milestones', m, 'amount', 'number', 'am')}<span></span><span></span>${del('milestones', m.id)}</div>`).join('')}<button class="add" data-add="milestones">${t('addMs')}</button>`
      : c.ms.length ? `<div class="mslist">${c.ms.map(card).join('')}</div>` : `<p class="sub">${t('noMs')}</p><button class="add" data-msedit>${t('addMs')}</button>`}
    ${!msEdit ? `<button class="btn2 wide" data-paysheet="">${t('logOtherPay')}</button>` : ''}</div>
  <div class="card"><h2>${t('history')}</h2>${pays.slice().reverse().map(x => `<div class="payrow2"><div class="pr-main"><b>${m0(x.amount)}</b><small>${fdate(x.paid_on)}${x.method ? ' · ' + esc(payM(x.method)) : ''}${x.milestone_id ? ' · ' + esc((c.ms.find(m => m.id === x.milestone_id) || {}).label || '') : ''}</small>${(+x.material_amount || +x.labor_amount) ? `<small class="pr-split"><span class="sw-mat"></span>${m0(x.material_amount)} <span class="sw-lab"></span>${m0(x.labor_amount)}</small>` : ''}${x.note ? `<small>${esc(x.note)}</small>` : ''}</div>
    <div class="pr-acts">${String(x.id).startsWith('tmp-') ? '' : `<button class="btn2 sm sendr" data-sendrcpt="${x.id}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12l16-8-6 16-3-7z"/></svg>${t('sendRcpt')}</button>${x.receipt_file ? `<button class="btn2 sm" data-rcptfile="${esc(x.receipt_file)}">${t('seeRcpt')}</button>` : `<button class="btn2 sm" data-rcpt="${x.id}">${t('seeRcpt')}</button>`}${del('payments', x.id)}`}</div></div>`).join('') || `<p class="sub">${t('none')}</p>`}</div>`;
}
function paySheet(msId, from) {
  const c = S.calc(cur), m = c.ms.find(x => x.id === msId) || null, due = m ? m.left : Math.max(0, c.bal), mix = estMix();
  const el = document.createElement('div'); el.className = 'insheet psheet'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-labelledby', 'ps-h');
  const chip = (name, v, lab, on) => `<label class="chipr"><input type="radio" name="${name}" value="${esc(v)}"${on ? ' checked' : ''}><span>${lab}</span></label>`;
  el.innerHTML = `<form class="in-box" id="psf"><h2 id="ps-h">${t('logPayBtn')}</h2><p>${m ? esc(m.label) + ' · ' : ''}${t('stillDue').replace('{a}', m0(due))}</p>
    <label class="ps-amtl">${t('amt')}<span class="ps-amtw"><span aria-hidden="true">$</span><input id="ps-amt" type="number" inputmode="decimal" step="any" min="0" value="${due > 0 ? Math.round(due * 100) / 100 : ''}"></span></label>
    ${due > 0 ? `<div class="chips"><button type="button" class="chipb" data-psamt="${due}">${t('payAll')} ${m0(due)}</button><button type="button" class="chipb" data-psamt="${Math.round(due / 2 * 100) / 100}">${t('half')} ${m0(due / 2)}</button></div>` : ''}
    <p class="ps-st" id="ps-st" aria-live="polite"></p>
    <fieldset><legend>${t('payMethod')}</legend><div class="chips">${PAYM.map((x, i) => chip('ps-m', x, payM(x), i === 0)).join('')}</div></fieldset>
    <fieldset><legend>${t('whereGoes')}</legend><div class="chips">${chip('ps-sp', 'est', t('spEst').replace('{p}', Math.round(mix * 100)), 1)}${chip('ps-sp', 'mat', t('spMat'))}${chip('ps-sp', 'lab', t('spLab'))}${chip('ps-sp', 'custom', t('spCustom'))}</div>
      <div class="ps-cust" id="ps-cust" hidden><label>${t('mat')}<input id="ps-mat" type="number" inputmode="decimal" step="any" min="0"></label><label>${t('lab')}<input id="ps-lab" type="number" inputmode="decimal" step="any" min="0"></label></div>
      <p class="ps-splitp" id="ps-splitp"></p></fieldset>
    <div class="grid2"><label>${t('date')}<input id="ps-date" type="date" value="${S.today()}"></label><label>${t('note')}<input id="ps-note" type="text" placeholder="${t('optional')}"></label></div>
    <div class="in-acts"><button class="primary" type="submit">${t('savePay')}</button><button class="btn2" type="button" data-psclose>${t('cancel')}</button></div></form>`;
  if (from) el.classList.add('grow');
  document.body.appendChild(el);
  if (from) { const r = from.getBoundingClientRect(), bx = el.querySelector('.in-box').getBoundingClientRect(); el.querySelector('.in-box').style.transformOrigin = `${Math.round(r.left + r.width / 2 - bx.left)}px ${Math.round(r.top + r.height / 2 - bx.top)}px`; }
  const $e = q => el.querySelector(q), amt = () => Math.max(0, +$e('#ps-amt').value || 0);
  const split = () => { const v = (el.querySelector('[name=ps-sp]:checked') || {}).value, a = amt();
    if (v === 'mat') return [a, 0]; if (v === 'lab') return [0, a];
    if (v === 'custom') { const mt = Math.min(a, Math.max(0, +$e('#ps-mat').value || 0)); return [mt, Math.round((a - mt) * 100) / 100]; }
    const mt = Math.round(a * mix * 100) / 100; return [mt, Math.round((a - mt) * 100) / 100]; };
  const upd = () => { const a = amt(), [mt, lb] = split();
    $e('#ps-st').className = 'ps-st ' + (a <= 0 ? '' : a >= due - 0.005 ? 'ok' : 'part');
    $e('#ps-st').textContent = a <= 0 ? '' : m ? (a >= due - 0.005 ? t('willBeFull') : t('willBePart').replace('{a}', m0(due - a))) : '';
    $e('#ps-cust').hidden = (el.querySelector('[name=ps-sp]:checked') || {}).value !== 'custom';
    if (!$e('#ps-cust').hidden && document.activeElement !== $e('#ps-lab')) $e('#ps-lab').value = lb || '';
    $e('#ps-splitp').innerHTML = a > 0 ? `<span class="sw-mat"></span>${t('mat')} <b>${m0(mt)}</b> <span class="sw-lab"></span>${t('lab')} <b>${m0(lb)}</b>` : ''; };
  const close = () => { el.classList.add('out'); setTimeout(() => el.remove(), 180); };
  el.addEventListener('input', e => { if (e.target.id === 'ps-lab') { const a = amt(); $e('#ps-mat').value = Math.max(0, Math.round((a - (+e.target.value || 0)) * 100) / 100); } upd(); });
  el.addEventListener('change', upd);
  el.addEventListener('click', e => { if (e.target === el || e.target.closest('[data-psclose]')) return close(); const b = e.target.closest('[data-psamt]'); if (b) { $e('#ps-amt').value = b.dataset.psamt; upd(); } });
  el.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
  $e('#psf').addEventListener('submit', async e => {
    e.preventDefault(); const a = amt(); if (!a) return $e('#ps-amt').focus();
    const btn = $e('#psf .primary'); if (btn.disabled) return; btn.disabled = true; btn.setAttribute('aria-busy', 'true');
    const [mt, lb] = split();
    const rec = { project_id: cur.project.id, milestone_id: m ? m.id : null, amount: a, paid_on: $e('#ps-date').value || S.today(), method: (el.querySelector('[name=ps-m]:checked') || {}).value || '', material_amount: mt, labor_amount: lb, note: $e('#ps-note').value.trim() };
    // Responde al instante (menos de 400 ms): palomita en el botón y el saldo baja contando.
    // El pago se guarda atrás; si el servidor falla, se quita y se avisa.
    const p = cur.project, pays = cur.payments, before = S.calc(cur).bal, tmp = { ...rec, id: 'tmp-' + Date.now() };
    btn.classList.add('done'); btn.innerHTML = `<svg class="pck" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg><span class="sr">${t('payOk')}</span>`;
    pays.push(tmp);
    const saving = API.insert('payments', rec);
    await new Promise(r => setTimeout(r, 420));
    close();
    if (cur && cur.project === p) { render(); const after = S.calc(cur).bal; document.querySelectorAll('[data-bal]').forEach(n => S.countTo(n, before, after, m0)); }
    let row;
    try { [row] = await Promise.all([saving, new Promise(r => setTimeout(r, 480))]); }
    catch (er) { console.error(er); const i = pays.indexOf(tmp); if (i > -1) pays.splice(i, 1); render(); S.toast(t('payNotSaved')); return; }
    const i = pays.indexOf(tmp); if (i > -1) pays[i] = row;
    if (cur && cur.project === p) { render(); afterSheet('pay', row); }
    try { // recibo guardado (completo o parcial)
      const file = await receiptFile(row);
      if (file) { const up = await API.update('payments', row.id, { receipt_file: file }); Object.assign(row, up); render(); }
      S.toast(t('payOkRcpt'));
    } catch (er) { console.error(er); S.toast(t('payOk')); }
  });
  upd(); setTimeout(() => $e('#ps-amt').focus(), 60);
}

// ---- Mandar el recibo al cliente: PDF por la hoja de compartir del telefono, o link por WhatsApp, texto o correo ----
async function rcptReady(x) { // recibo guardado (lo crea si el pago es de antes) y el PDF para compartir
  const ps = paySorted(), i = ps.findIndex(y => y.id === x.id), c = S.calc(cur), m = c.ms.find(z => z.id === x.milestone_id);
  const snap = S.docs.snapshot(cur, settings, docLang || S.L), upTo = ps.slice(0, i + 1).reduce((a, y) => a + (+y.amount || 0), 0);
  snap.inv = { type: 'receipt', no: `R-${pshort()}-${i + 1}`, label: [m && m.label, x.note].filter(Boolean).join(' · '), amount: +x.amount || 0, date: x.paid_on || S.today(), paidToDate: upTo, method: x.method || '', stage: m ? { label: m.label, amount: +m.amount || 0, left: m.left } : null };
  const { blob } = await S.docs.blob('invoice', snap), pdf = new Blob([blob], { type: 'application/pdf' });
  if (!x.receipt_file) { try { const path = await API.upload('docs', `${cur.project.id}/recibo-${snap.inv.no}-${Date.now().toString(36)}.pdf`, pdf); Object.assign(x, await API.update('payments', x.id, { receipt_file: path })); } catch (er) { console.warn('receipt save', er); } }
  return { pdf, no: snap.inv.no };
}
async function sendRcpt(id) {
  const x = cur.payments.find(y => y.id === id); if (!x) return;
  const p = cur.project, who = (p.client_name || '').replace(/\s*\(.*\)\s*$/, '').split(' ')[0] || '', link = clientLink(p) + '&tab=pays';
  const el = document.createElement('div'); el.className = 'insheet aftsheet'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-labelledby', 'sr-h');
  el.innerHTML = `<div class="in-box"><h2 id="sr-h">${t('sendRcptT')}</h2><p class="sr-sub">${esc(p.client_name || '')} · ${m0(x.amount)} · ${fdate(x.paid_on)}</p><div class="af-acts" id="sr-acts"><p class="sub" aria-live="polite">${t('rcptMaking')}</p></div><div class="in-acts"><button class="btn2" data-sr="close">${t('afDone')}</button></div></div>`;
  const close = () => { el.classList.add('out'); setTimeout(() => el.remove(), 180); };
  el.addEventListener('click', e => { if (e.target === el) close(); });
  el.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
  document.body.appendChild(el);
  let r;
  try { r = await rcptReady(x); } catch (er) { console.error(er); el.querySelector('#sr-acts').innerHTML = `<p class="sub">${t('saveErr')}</p>`; return; }
  render();
  const msg = t('waRcpt').replace('{n}', who).replace('{a}', m0(x.amount)).replace('{l}', link).replace(/\s+,/, ',');
  const file = new File([r.pdf], `Recibo-${r.no}.pdf`, { type: 'application/pdf' });
  const canFile = !!(navigator.canShare && navigator.canShare({ files: [file] }));
  const d = (p.client_phone || '').replace(/\D/g, ''), ph = d.length === 10 ? '1' + d : d;
  const I = { share: '<path d="M4 12v7h16v-7M12 3v12M8 7l4-4 4 4"/>', wa: '<path d="M4 20l1.4-4A8 8 0 1 1 8 18.6z"/>', sms: '<path d="M4 5h16v11H8l-4 4z"/>', mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>', dl: '<path d="M12 3v12M8 11l4 4 4-4M4 20h16"/>' };
  const big = (k, cls, title, sub, attrs) => `<${attrs.startsWith('href') ? 'a' : 'button'} class="bigact ${cls}" ${attrs}><svg viewBox="0 0 24 24" aria-hidden="true">${I[k]}</svg><span><b>${title}</b><small>${sub}</small></span></${attrs.startsWith('href') ? 'a' : 'button'}>`;
  el.querySelector('#sr-acts').innerHTML = [
    canFile ? big('share', 'pay', t('srPdf'), t('srPdfSub'), 'data-sr="share"') : '',
    ph ? big('wa', 'wa', t('srWa').replace('{n}', esc(who || t('client'))), t('srLinkSub'), `href="https://wa.me/${ph}?text=${encodeURIComponent(msg)}" target="_blank" rel="noopener"`) : '',
    ph ? big('sms', '', t('srSms').replace('{p}', esc(p.client_phone)), t('srLinkSub'), `href="sms:+${ph}?&body=${encodeURIComponent(msg)}"`) : '',
    p.client_email ? big('mail', '', t('srMail').replace('{e}', esc(p.client_email)), t('srLinkSub'), `href="mailto:${esc(p.client_email)}?subject=${encodeURIComponent(t('srMailSubj').replace('{no}', r.no))}&body=${encodeURIComponent(msg)}"`) : '',
    !canFile ? big('dl', '', t('srDl'), t('srDlSub'), 'data-sr="dl"') : '',
    !ph && !p.client_email ? `<p class="sub">${t('srNoContact')}</p>` : ''
  ].join('');
  el.addEventListener('click', async e => {
    const b = e.target.closest('[data-sr]'); if (!b) return;
    if (b.dataset.sr === 'close') return close();
    if (b.dataset.sr === 'share') { try { await navigator.share({ files: [file], title: `Recibo ${r.no}`, text: msg }); close(); } catch (er) { if (er && er.name !== 'AbortError') S.toast(t('saveErr')); } }
    if (b.dataset.sr === 'dl') { const u = URL.createObjectURL(r.pdf), a = Object.assign(document.createElement('a'), { href: u, download: file.name }); document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 4000); }
  });
  const f = el.querySelector('.bigact'); f && f.focus();
}
async function receiptFile(x) {
  const c = S.calc(cur), snap = S.docs.snapshot(cur, settings, docLang || S.L), ps = paySorted(), i = ps.findIndex(y => y.id === x.id);
  const upTo = ps.slice(0, i + 1).reduce((a, y) => a + (+y.amount || 0), 0), m = c.ms.find(z => z.id === x.milestone_id);
  snap.inv = { type: 'receipt', no: `R-${pshort()}-${i + 1}`, label: [m && m.label, x.note].filter(Boolean).join(' · '), amount: +x.amount || 0, date: x.paid_on || S.today(), paidToDate: upTo, method: x.method || '', stage: m ? { label: m.label, amount: +m.amount || 0, left: m.left } : null };
  const { blob } = await S.docs.blob('invoice', snap);
  return API.upload('docs', `${cur.project.id}/recibo-${snap.inv.no}-${Date.now().toString(36)}.pdf`, new Blob([blob], { type: 'application/pdf' }));
}
function cChanges() {
  const sts = ['draft', 'pending', 'approved', 'declined'].map(s => [s, t('co_' + s)]);
  return `<div class="card"><h2>${t('changes')}</h2><p class="sub">${t('coHint')}</p>
  ${cur.change_orders.slice().sort((a, b) => String(b.created_at).localeCompare(String(a.created_at))).map(co => `<div class="co"><div class="row r-co" style="border:0;padding:0">${fld('change_orders', co, 'title', 'text', 'tt')}${sel('change_orders', co, 'kind', kinds(), 'tp')}${fld('change_orders', co, 'amount', 'number', 'am')}${sel('change_orders', co, 'status', sts, 'stsel')}${del('change_orders', co.id)}
  <textarea class="det" rows="2" data-t="change_orders" data-id="${co.id}" data-f="details" aria-label="${t('f_details')}" style="display:block;width:100%;padding:10px 12px;border:1px solid var(--line);border-radius:10px;background:var(--bg);font-size:16px">${esc(co.details)}</textarea></div>
  <div class="acts">${co.status === 'draft' ? `<button class="primary" data-sendco="${co.id}">${t('sendClient')}</button>` : `<span class="pill ${co.status}">${t('co_' + co.status)}</span>`}${co.decided_by ? `<small class="sub" style="margin:0">${t('by')} ${esc(co.decided_by)} · ${fdate(co.decided_at)}</small>` : ''}</div>${co.signature ? `<img class="sigimg" src="${co.signature}" alt="">` : ''}</div>`).join('') || `<p class="sub">${t('none')}</p>`}
  <button class="add" data-add="change_orders">${t('addCo')}</button></div>`;
}
let pending = [];
function cProgress() {
  const c = S.calc(cur);
  return `<div class="card"><h2>${t('updates')}</h2><label>${t('newUpd')}<textarea id="nu" rows="3"></textarea></label>
  <div class="acts" style="display:flex;gap:10px;flex-wrap:wrap;align-items:center;margin-bottom:6px"><label class="btn2 drop" style="margin:0;color:var(--ink)">${t('addPhotos')}<input id="nuf" type="file" accept="image/*" multiple></label><span id="nuc" class="sub" style="margin:0">${pending.length ? pending.length + ' ' + t('photosSel') : ''}</span><button class="primary" data-post>${t('postUpd')}</button></div>
  ${cur.updates.slice().sort((a, b) => String(b.created_at).localeCompare(String(a.created_at))).map(u => `<div class="upd" style="margin-top:16px"><small>${fdate(u.created_at)}</small><div class="row" style="grid-template-columns:minmax(0,1fr) 44px;border:0;padding:4px 0">${fld('updates', u, 'body')}${del('updates', u.id)}</div>${S.photos(u.photos)}</div>`).join('')}</div>
  <div class="card"><div class="cardhead"><h2>${t('steps')}</h2><button class="btn2 sm" data-stepedit aria-pressed="${stepEdit}">${stepEdit ? t('doneEdit') : t('edit')}</button></div><p class="sub">${c.sd} / ${cur.steps.length} · ${c.pct}%</p><div class="bar"><i style="width:${c.pct}%"></i></div>
  ${stepEdit ? sorted('steps').map(s => `<div class="row r-step">${chk('steps', s, 'done', t('f_done') + ': ' + (s.title || ''))}${fld('steps', s, 'title', 'text', 'tt')}${fld('steps', s, 'due_date', 'date', 'd')}${del('steps', s.id)}</div>`).join('') + `<button class="add" data-add="steps">${t('addStep')}</button>`
    : `<ul class="checklist">${(() => { const ss = sorted('steps'), nx = ss.find(s => !s.done); return ss.map(s => `<li><button class="ckrow${s.done ? ' done' : ''}${nx && nx.id === s.id ? ' cur' : ''}" data-stepdone="${s.id}" data-id="${s.id}" aria-pressed="${!!s.done}"><span class="ckbox" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="m6 12 4 4 8-9"/></svg></span><span class="ck-t"><b>${esc(s.title || '·')}</b>${S.team && S.team.doneBy(s) ? `<small>${esc(S.team.doneBy(s))}</small>` : ''}${s.due_date ? `<small class="${!s.done && s.due_date < S.today() ? 'late' : ''}">${fdate(s.due_date)}</small>` : ''}</span>${nx && nx.id === s.id ? `<span class="ck-now">${t('ckNow')}</span>` : ''}</button></li>`).join(''); })()}</ul>${cur.steps.length ? '' : `<button class="add" data-stepedit>${t('addStep')}</button>`}`}</div>`;
}
function cMats() {
  const c = S.calc(cur);
  return `<div class="card"><h2>${t('materials')}</h2><p class="sub">${c.mb} / ${cur.materials.length} · ${t('matPriv')}</p>
  ${sorted('materials').map(m => `<div class="row r-mat2">${chk('materials', m, 'purchased', t('purchased') + ': ' + (m.name || ''))}${fld('materials', m, 'name', 'text', 'nm')}${fld('materials', m, 'qty', 'number', 'q')}${fld('materials', m, 'unit', 'text', 'u')}${fld('materials', m, 'purchased_on', 'date', 'dt')}${del('materials', m.id)}</div>`).join('')}
  <button class="add" data-add="materials">${t('addMat')}</button><p class="hint">✓ = ${t('purchased')} · ${t('qty')} · ${t('unit')} · ${t('datePaid')}</p></div>`;
}
function cEst() {
  const c = S.calc(cur), p = cur.project;
  return `<div class="card"><div class="secthead" style="margin:0"><h2 style="margin-inline-end:auto">${t('estimate')}</h2><button class="btn2" data-doc="estimate">${t('dlEstimate')}</button></div>
  <p class="sub">${t('materials')}: <b>${money(c.subM)}</b> · ${t('labor')}: <b>${money(c.subL)}</b> · ${t('taxMat')}: <b>${money(c.tax)}</b> · ${t('total')}: <b>${money(c.tot)}</b></p>
  ${sorted('items').map(x => `<div class="row r-item">${fld('items', x, 'description', 'text', 'dd')}${sel('items', x, 'kind', kinds(), 'tp')}${fld('items', x, 'qty', 'number', 'q')}${fld('items', x, 'price', 'number', 'p')}${del('items', x.id)}</div>`).join('')}
  <button class="add" data-add="items">${t('addItem')}</button><label style="max-width:220px;margin-top:14px">${t('taxp')}${fld('projects', p, 'tax_rate', 'number')}</label></div>`;
}
const ta = (tb, r, f, rows = 3) => `<textarea rows="${rows}" data-t="${tb}" data-id="${r.id ?? ''}" data-f="${f}" aria-label="${esc(t(f === 'warranty' ? 'warranty' : 'extraTerms'))}" style="display:block;width:100%;margin-top:4px;padding:10px 12px;border:1px solid var(--line);border-radius:10px;background:var(--bg);font-size:16px">${esc(r[f] || '')}</textarea>`;
let docLang = null;
function cDocs() {
  const lang = docLang || S.L, miss = [['legal_name', 'legalName'], ['license_no', 'licenseNo'], ['address', 'bizAddress']].filter(([f]) => !String(settings[f] || '').trim()).map(([, k]) => t(k));
  const hasContract = cur.documents.some(x => x.kind === 'contract' && x.status !== 'void');
  const docs = cur.documents.slice().sort((x, y) => String(y.created_at).localeCompare(String(x.created_at)));
  return S.docPathHtml(cur, { act: x => x.doc && x.doc.snapshot && x.doc.snapshot.ds ? S.dsTrack(x.doc, {}) + (x.state === 'done' && x.doc.file ? `<button class="btn2 dp-btn" data-dlsigned="${x.doc.id}">${t('dlSigned')}</button>` : x.doc.file ? '' : `<button class="btn2 dp-btn" data-upsigned="${x.doc.id}">${t('upSignedPdf')}</button>`) : x.state === 'wait' && (x.key === 'pCon' || x.key === 'pDone') ? (x.doc.snapshot && x.doc.snapshot.via === 'docusign' ? `<small class="dp-ds">${t('pDocuSignA')}</small>` : '') + `<button class="btn2 dp-btn" data-upsigned="${x.doc.id}">${t('upSignedPdf')}</button>` : x.state === 'done' && x.doc && x.doc.file ? `<button class="btn2 dp-btn" data-dlsigned="${x.doc.id}">${t('dlSigned')}</button>` : '' }) + `<div class="card"><h2>${t('docs')}</h2><p class="sub">${t('docsSub')}</p>
  ${miss.length ? `<p class="hint" style="color:#b23a26;font-weight:600">${t('missingFor')}: ${miss.join(', ')}</p>` : ''}
  <div class="linkbox" style="margin-top:10px"><label style="margin:0">${t('docLang')} <select id="doclang" style="min-height:44px;margin-inline-start:6px">${[['es', 'Español'], ['en', 'English']].map(([v, l]) => `<option value="${v}"${lang === v ? ' selected' : ''}>${l}</option>`).join('')}</select></label></div>
  <div class="linkbox" style="margin-top:12px"><button class="btn2" data-doc="estimate">${t('dlEstimate')}</button><button class="primary" data-mkdoc="contract">${t('mkContract')}</button><button class="btn2" data-mkdoc="completion">${t('mkCompletion')}</button></div>
  ${hasContract ? '' : `<p class="hint">${t('noContractYet')}</p>`}<p class="hint">${t('docsHint')}</p>
  <div class="linkbox" style="margin-top:14px;padding-top:14px;border-top:1px solid var(--line)"><label style="margin:0">${t('upKind')} <select id="upkind" style="min-height:44px;margin-inline-start:6px">${['contract', 'estimate', 'completion'].map(k => `<option value="${k}">${t('doc_' + k)}</option>`).join('')}</select></label><button class="btn2" data-updoc>${t('upDoc')}</button></div><p class="hint">${t('upDocHint')}</p></div>
  <div class="card">${docs.map(x => `<div class="co"><div class="top2"><b>${t('doc_' + x.kind)}${x.snapshot && x.snapshot.items ? ' · ' + (x.lang || 'es').toUpperCase() : ' · ' + t('uploadedDoc')}</b><b class="amt">${money(x.total)}</b></div>
    <small class="sub">${fdate(x.created_at)}</small>
    <div class="acts">${sel('documents', x, 'status', ['draft', 'sent', 'signed', 'void'].map(s => [s, t('ds_' + s)]), 'stsel')}${x.file ? `<button class="primary" data-dlsigned="${x.id}">${t('dlSigned')}</button>` : ''}${x.snapshot && x.snapshot.items ? `<button class="btn2" data-dl="${x.id}">${x.file ? t('dlOriginal') : t('download')}</button>` : ''}<button class="btn2" data-upsigned="${x.id}">${t('upSigned')}</button>${x.status === 'draft' || (x.file && !(x.snapshot && x.snapshot.items)) ? del('documents', x.id) : ''}</div>
    ${x.file ? `<small class="sub" style="color:var(--ok);font-weight:600">✓ ${t('signedFile')}</small>` : ''}
    ${x.signature ? `<small class="sub" style="color:var(--ok);font-weight:600">✓ ${t('signedAt')} · ${esc(x.signed_by || '')} · ${fdate(x.signed_at)}</small><img class="sigimg" src="${x.signature}" alt="">` : ''}
    ${x.status === 'signed' ? `<div class="grid2" style="margin-top:10px"><label>${t('signedBy')}${fld('documents', x, 'signed_by')}</label><label>${t('signedOn')}${fld('documents', x, 'signed_on', 'date')}</label></div>` : ''}</div>`).join('') || `<p class="sub">${t('none')}</p>`}</div>
  <div class="card"><h2>${t('contractData')}</h2><p class="sub">${t('contractDataSub')}</p><div class="grid2" style="margin-top:12px">
  <label>${t('legalName')}${fld('settings', settings, 'legal_name')}</label><label>${t('licenseNo')}${fld('settings', settings, 'license_no')}</label>
  <label>${t('bizAddress')}${fld('settings', settings, 'address')}</label><label>${t('phone')}${fld('settings', settings, 'phone', 'tel')}</label><label>WhatsApp${fld('settings', settings, 'whatsapp', 'tel')}</label></div>
  <div class="grid2"><label>${t('revUrl')}${fld('settings', settings, 'review_url', 'url')}</label><label>${t('notifyEmail')}${fld('settings', settings, 'notify_email', 'email')}</label></div><p class="hint">${t('revUrlHint')} ${t('notifyHint')}</p>
  <label>${t('warranty')}${ta('settings', settings, 'warranty')}</label><p class="hint">${t('warrantyHint')}</p>
  <label style="margin-top:12px">${t('extraTerms')}${ta('settings', settings, 'extra_terms', 4)}</label>
  <p class="hint" style="margin-top:12px">${t('legalNote')}</p></div>`;
}
function cMsgs() {
  const me = settings.contact_name || t('contractor');
  return `<div class="card"><h2>${t('messages')}</h2><div class="chat" id="chat">${cur.comments.slice().sort((a, b) => String(a.created_at).localeCompare(String(b.created_at))).map(m => `<div class="bub ${m.author === 'contractor' ? 'me' : ''}"><small>${esc(m.name || (m.author === 'client' ? t('client') : me))} · ${fdate(m.created_at)}</small><p>${esc(m.body)}</p></div>`).join('') || `<p class="sub">${t('none')}</p>`}</div>
  <form class="sendrow" id="msgf"><textarea id="rp" rows="2" placeholder="${t('writeMsg')}" aria-label="${t('writeMsg')}"></textarea><button class="primary" type="submit">${t('send')}</button></form></div>`;
}
const clientLink = p => new URL('proyecto.html?p=' + p.client_token, location.href).href;
/* when a job is finished, ask the client for a Google review: reviews are what moves Sonec up on Google */
function reviewCard(p) {
  if (stOf(p) !== 'done') return '';
  const url = String(settings.review_url || '').trim();
  if (!url) return `<div class="card review"><h2>${t('revT')}</h2><p class="sub">${t('revNoLink')}</p><label>${t('revUrl')}${fld('settings', settings, 'review_url', 'url')}</label><p class="hint">${t('revUrlHint')}</p></div>`;
  const first = (p.client_name || '').replace(/\s*\(.*\)\s*$/, '').replace(/^familia\s+/i, '').split(' ')[0] || '';
  const lang = docLang || S.L, msg = encodeURIComponent(S.T[lang].revMsg.replace('{n}', first).replace(/\s+,/, ',') + url);
  const digits = (p.client_phone || '').replace(/\D/g, ''), phone = digits.length === 10 ? '1' + digits : digits;
  return `<div class="card review"><span class="stars" aria-hidden="true">★★★★★</span><h2>${t('revT')}</h2><p class="sub">${t('revS')}</p>
  <div class="acts">${phone ? `<a class="primary" href="https://wa.me/${phone}?text=${msg}" target="_blank" rel="noopener">WhatsApp</a><a class="btn2" href="sms:+${phone}?&body=${msg}">${t('sms')}</a>` : ''}${p.client_email ? `<a class="btn2" href="mailto:${esc(p.client_email)}?subject=${encodeURIComponent(S.T[lang].revSubj)}&body=${msg}">${t('mail')}</a>` : ''}<button class="btn2" data-copylink="${esc(url)}">${t('revCopy')}</button></div>
  ${phone || p.client_email ? '' : `<small class="sbhint">${t('noPhone')}</small>`}</div>`;
}
function groupRow(p) {
  const others = B.map(b => b.project).filter(q => q.id !== p.id);
  if (!others.length) return '';
  const mates = p.client_group ? others.filter(q => q.client_group === p.client_group) : [];
  const cands = others.filter(q => !mates.includes(q));
  const nm = q => esc((q.client_name ? q.client_name.replace(/\s*\(.*\)\s*$/, '') + ' · ' : '') + (q.title || t('project')));
  return `<div class="grp"><b>${t('grpT')}</b><small class="sub" style="display:block">${t('grpS')}</small>
  <select data-grp="${p.id}" aria-label="${t('grpT')}"><option value="">${mates.length ? t('grpNone') : t('grpPick')}</option>${mates.length ? `<option value="keep" selected>${t('grpWith').replace('{x}', mates.map(q => esc(q.title)).join(', '))}</option>` : ''}${cands.sort((a, b) => (a.client_name === p.client_name ? -1 : 0) - (b.client_name === p.client_name ? -1 : 0)).map(q => `<option value="${q.id}">${nm(q)}</option>`).join('')}</select></div>`;
}
function shareBar(p) {
  const link = clientLink(p), digits = (p.client_phone || '').replace(/\D/g, ''), phone = digits.length === 10 ? '1' + digits : digits;
  const msg = encodeURIComponent(t('shareMsg').replace('{n}', (p.client_name || '').replace(/\s*\(.*\)\s*$/, '').replace(/^familia\s+/i, '').split(' ')[0] || '').replace(/\s+,/, ',') + link);
  return `<div class="sharebar"><div class="sbtxt"><b>${t('shareT')}</b><small>${t('shareS')}</small></div>
  <div class="sbbtn"><button class="primary" data-copylink="${esc(link)}">${t('copy')}</button>
  ${menu((S.L === 'es' ? 'Enviar' : 'Send') + ' ▾', `<a href="https://wa.me/${phone}?text=${msg}" target="_blank" rel="noopener">WhatsApp</a><a href="sms:${phone ? '+' + phone : ''}?&body=${msg}">${t('sms')}</a><a href="mailto:${esc(p.client_email || '')}?subject=${encodeURIComponent((S.L === 'es' ? 'Tu proyecto con Sonec: ' : 'Your project with Sonec: ') + (p.title || ''))}&body=${msg}">${t('mail')}</a>`)}
  <a class="btn2" href="${esc(link)}" target="_blank" rel="noopener">${t('open')}</a></div>
  ${phone ? '' : `<small class="sbhint">${t('noPhone')}</small>`}${groupRow(p)}</div>`;
}
const tx = (tb, r, f, rows = 4, ph = '') => `<textarea rows="${rows}" data-t="${tb}" data-id="${r.id}" data-f="${f}" aria-label="${esc(t('f_' + f))}" maxlength="4000" placeholder="${esc(ph)}" class="tarea">${esc(r[f] || '')}</textarea>`;
function contactBtns(p) {
  const ph = S.intl(p.client_phone), link = clientLink(p);
  return `<div class="cbtns">${p.client_phone ? `<a class="btn2" href="tel:+${ph}">${t('call')}</a><a class="btn2" href="sms:+${ph}">${t('textMsg')}</a><a class="btn2" href="https://wa.me/${ph}" target="_blank" rel="noopener">WhatsApp</a>` : ''}${p.client_email ? `<a class="btn2" href="mailto:${esc(p.client_email)}">${t('mail')}</a>` : ''}</div>`;
}
function cProj() {
  const p = cur.project, link = clientLink(p);
  if (!editSnap || editSnap.id !== p.id) editSnap = snapOf(p);
  const bar = `<div class="edbar" role="region" aria-label="${t('edBarT')}"><div class="edbar-in"><span class="edbar-t"><b>${t('edBarT')}</b><small>${t('edBarS')}</small></span><button class="btn2" data-edcancel>${t('edCancel')}</button><button class="primary" data-eddone>${t('edDone')}</button></div></div>`;
  return `<div class="card"><h2>${t('clientCard')}</h2><p class="sub">${t('clientCardSub')}</p>
  <label>${t('fullName')}${fld('projects', p, 'client_name')}</label>
  <div class="grid2"><label>${t('phone1')}${fld('projects', p, 'client_phone', 'tel')}</label><label>${t('email')}${fld('projects', p, 'client_email', 'email')}</label>
  <label>${t('phone2')}${fld('projects', p, 'client_phone2', 'tel')}</label></div>
  ${contactBtns(p)}${groupRow(p) ? `<div class="grpbox">${groupRow(p)}</div>` : ''}</div>
  <div class="card"><h2>${t('projCard')}</h2><div class="grid2" style="margin-top:12px">
  <label>${t('ptitle')}${fld('projects', p, 'title')}</label><label>${t('status')}${sel('projects', { ...p, status: stOf(p) }, 'status', STATUSES.map(s => [s, t('st_' + s)]))}</label>
  <label>${t('service')}${sel('projects', { ...p, service: p.service || 'other' }, 'service', S.SERVICES.map(s => [s, t('svc_' + s)]))}</label><label>${t('projAddress')}${fld('projects', p, 'address')}</label>
  <label>${t('start')}${fld('projects', p, 'start_date', 'date')}</label><label>${t('end')}${fld('projects', p, 'end_date', 'date')}</label></div>
  <label>${t('details')}${tx('projects', p, 'details', 5, t('detailsPh'))}</label><p class="hint">${t('detailsHint')}</p>
  <label class="testsw"><input type="checkbox" data-t="projects" data-id="${p.id}" data-f="is_test"${p.is_test ? ' checked' : ''}> <span><b>${t('testToggle')}</b><small>${t('testHint')}</small></span></label></div>
  ${S.team ? S.team.siteCard(p) : ''}
  <div class="card"><h2>${t('clientLink')}</h2><p class="sub">${t('linkHint')}</p><div class="linkbox"><code id="clink">${esc(link)}</code></div><p class="hint">${t('rotateHint')}</p><button class="btn2" data-rotate>${t('rotate')}</button></div>
  <div class="card"><div class="linkbox"><button class="btn2" data-dup>${t('duplicate')}</button></div></div>
  <div class="card"><h2>${t('deleteP')}</h2><p class="sub">${t('deleteConfirm')}</p><div class="linkbox"><input id="delc" style="flex:1 1 200px;padding:10px 12px;border:1px solid var(--line);border-radius:10px;background:var(--bg);min-height:44px;font-size:16px" aria-label="${t('deleteP')}"><button class="btn2 danger" data-delp>${t('deleteP')}</button></div></div>${bar}`;
}

/* ---------- render keeps focus where the user was typing ---------- */
let instTried = false;
function render() {
  if (view === 'home' && !instTried && S.installSheet) { instTried = true; setTimeout(() => { if (view === 'home') S.installSheet('admin'); }, 1500); }
  const a = document.activeElement, ds = (a && a.dataset) || {};
  const key = ds.f ? `[data-t="${ds.t}"][data-id="${ds.id}"][data-f="${ds.f}"]` : ds.del ? `[data-del="${ds.del}"]` : (a && a.id ? '#' + a.id : null);
  const y = scrollY;
  app.innerHTML = view === 'setup' ? setup() : view === 'login' ? login() : view === 'home' ? home() : view === 'leads' ? leadsView() : view === 'settings' ? settingsView() : view === 'biz' ? topbar() + S.biz.view(B, leads, { stOf, isStale }).replace('<main>', '<main class="withnav">') + appnav() : view === 'team' && S.team ? topbar() + S.team.view(B, { rerender: () => { if (view === 'team' || view === 'project') render(); }, reload: async () => { await loadAll(); if (cur) cur = B.find(b => b.project.id === cur.project.id) || cur; } }).replace('<main>', '<main class="withnav">') + appnav() : view === 'project' ? project() : S.skeleton(4);
  if (S.team) { S.team.state.B = B; S.team.state.rerender = () => { if (view === 'team' || view === 'project') render(); }; if (view === 'team') S.team.mount(); }
  if (view === 'home' && /^#stripe/.test(location.hash)) { try { history.replaceState(null, '', location.pathname); } catch (_) {} view = 'settings'; setOpen = 'stripe'; loadStripe(); return render(); }
  if (view !== lastView) { const mn = app.querySelector('main.withnav'); if (mn) mn.classList.add('enter'); lastView = view; }
  document.title = 'Sonec · ' + t('contractor');
  scrollTo(0, y);
  if (key) { const n = document.querySelector(key); if (n) n.focus({ preventScroll: true }); }
  const ch = $('#chat'); if (ch) ch.scrollTop = ch.scrollHeight;
  const on = document.querySelector('.cbar button.on'); if (on && on.scrollIntoView) on.scrollIntoView({ block: 'nearest', inline: 'nearest' });
}

/* ---------- data ---------- */
/* sin señal: se abre con la última copia guardada en el teléfono */
let offline = false;
const CACHE_K = 'sonec-last-data';
// the saved copy belongs to one user: another account on the same phone never sees it
const myCache = uid => { let c = null; try { c = JSON.parse(localStorage.getItem(CACHE_K) || 'null'); } catch (_) {} return c && uid && c.uid === uid ? c : null; };
let refreshing = false;
async function loadAll() {
  const s = await API.session().catch(() => null), uid = s && s.user ? s.user.id : null;
  try {
    [settings, B, leads] = await Promise.all([API.getSettings(), API.loadAll(), API.listLeads().catch(() => [])]);
    offline = false;
    if (S.team && API.crewLoad && !S.team.state.D) { S.team.state.B = B; S.team.load(); }
    try { localStorage.setItem(CACHE_K, JSON.stringify({ at: Date.now(), uid, settings, B, leads })); } catch (_) {}
  } catch (x) {
    const c = myCache(uid);
    if (!c || !(navigator.onLine === false || /fetch|network|load failed/i.test(x.message || ''))) throw x;
    ({ settings, B, leads } = c); offline = c.at;
  }
}
/* fast start: paint the saved copy at once, then bring the fresh data and repaint (never under someone typing) */
async function freshInBackground() {
  try { const id = cur && cur.project.id, tab = ctab; await loadAll(); ctab = tab; if (id) cur = B.find(b => b.project.id === id) || cur; if (view === 'project' && !cur) view = 'home'; } catch (_) {}
  refreshing = false;
  const busy = () => document.activeElement && document.activeElement.closest('input, textarea, select, [contenteditable="true"], dialog[open]');
  const paint = () => { if (view === 'project' && cur) openProject(cur.project.id); else render(); };
  if (!busy()) return paint();
  const bar = document.querySelector('.offbar.fresh'); if (bar) bar.remove();
  document.addEventListener('focusout', function again() { setTimeout(() => { if (busy()) return; document.removeEventListener('focusout', again); paint(); }, 50); });
}
addEventListener('online', async () => { if (!offline) return; try { await loadAll(); if (['home', 'biz', 'leads', 'settings'].includes(view)) render(); else if (view === 'project' && cur) openProject(cur.project.id); S.toast(t('backOnline')); } catch (_) {} });
/* notificaciones al celular */
let pushSt = 'unknown', lastView = '', stripeSt = null;
async function loadStripe() { try { stripeSt = await API.stripeConnect('status'); } catch (e) { stripeSt = { error: String(e.message || e) }; } if (view === 'settings') render(); }
const pushOk = () => 'serviceWorker' in navigator && 'PushManager' in window && 'Notification' in window;
const pushHidden = () => { try { return !!localStorage.getItem('sonec-nopush'); } catch (_) { return false; } };
async function checkPush() {
  if (!pushOk()) { pushSt = 'unsupported'; return; }
  try { const reg = await navigator.serviceWorker.getRegistration(); const sub = reg && await reg.pushManager.getSubscription(); pushSt = sub ? 'on' : 'off'; if (sub && API.pushLang) API.pushLang(sub.endpoint, S.L).catch(() => {}); } catch (_) { pushSt = 'off'; }
  if (view === 'home' || view === 'settings') render();
}
const pushCard = () => pushSt === 'off' && !pushHidden() && !offline ? `<div class="card pushc"><div><b>${t('pushT')}</b><p class="sub" style="margin:2px 0 0">${t('pushS')}</p></div><div class="acts" style="margin:0"><button class="primary" data-push>${t('pushOn')}</button><button class="btn2" data-nopush>${t('hide')}</button></div></div>` : '';
function openProject(id) {
  cur = B.find(b => b.project.id === id); if (!cur) { view = 'home'; return render(); }
  view = 'project'; ctab = ctab || 'dash'; try { history.replaceState(null, '', '#' + id); } catch (_) {}
  render(); scrollTo(0, 0);
}
const rowOf = (tb, id) => tb === 'leads' ? leads.find(r => r.id === id) : tb === 'projects' ? cur.project : tb === 'settings' ? settings : cur[tb].find(r => r.id === id);
const DEF = {
  items: () => ({ kind: 'mat', description: '', qty: 1, price: 0 }), materials: () => ({ name: '', qty: 1, unit: '' }), steps: () => ({ title: '' }),
  milestones: () => ({ label: '', amount: 0 }), budget: () => ({ category: '', amount: 0 }), change_orders: () => ({ title: '', kind: 'mat', amount: 0, status: 'draft' })
};

async function save(tb, id, f, v) {
  setDot(t('saving'));
  try {
    const row = rowOf(tb, id);
    const patch = { [f]: v };
    if (tb === 'materials' && f === 'purchased' && v && !row.purchased_on) patch.purchased_on = S.today();
    const res = tb === 'settings' ? await API.saveSettings(patch) : await API.update(tb, id, patch);
    Object.assign(row, res || patch); setDot(t('saved') + ' ✓');
    return true;
  } catch (e) { setDot(''); fail(e); return false; }
}

app.addEventListener('change', async e => {
  if (e.target.id === 'xe-file') return readReceipt(e.target.files[0]);
  if (e.target.id === 'taxper') { S.biz.state.tax = e.target.value; render(); return; }
  if (e.target.id === 'usageon') { window.Insights && window.Insights.setOff && window.Insights.setOff(!e.target.checked); S.toast(t('saved') + ' ✓'); return; }
  const n = e.target, d = n.dataset;
  if (n.id === 'doclang') { docLang = n.value; return; }
  if (d.grp) {
    const me = B.find(b => b.project.id === d.grp).project, v = n.value; if (v === 'keep') return;
    try {
      if (!v) { await API.update('projects', me.id, { client_group: null }); me.client_group = null; }
      else { const other = B.find(b => b.project.id === v).project, g = other.client_group || me.client_group || other.id;
        await Promise.all([API.update('projects', me.id, { client_group: g }), API.update('projects', other.id, { client_group: g })]); me.client_group = g; other.client_group = g; }
      S.toast(t('saved') + ' ✓'); render();
    } catch (er) { fail(er); }
    return;
  }
  if (n.id === 'nuf') { pending = [...n.files]; const c = $('#nuc'); if (c) c.textContent = pending.length ? pending.length + ' ' + t('photosSel') : ''; return; }
  if (!d.f) return;
  let v = n.type === 'checkbox' ? n.checked : n.value;
  if (n.type === 'number') v = v === '' ? (d.f === 'quote_amount' ? null : 0) : +v;
  if (d.t === 'leads' && d.f === 'quote_amount' && v != null) v = Math.max(0, v);
  if (n.type === 'date' && !v) v = null;
  if (d.f === 'budget_id' && !v) v = null;
  if (d.t === 'projects' && (d.f === 'client_phone' || d.f === 'client_phone2') && v) { if (!S.phoneOk(v)) { S.toast(t('errPhone')); n.setAttribute('aria-invalid', 'true'); S.shake(n); return n.focus(); } v = S.fmtPhone(v); n.value = v; n.removeAttribute('aria-invalid'); }
  if (d.t === 'projects' && d.f === 'client_email' && v) { if (!S.emailOk(v)) { S.toast(t('errEmail')); n.setAttribute('aria-invalid', 'true'); S.shake(n); return n.focus(); } v = v.trim().toLowerCase(); n.value = v; n.removeAttribute('aria-invalid'); }
  if (d.t === 'projects' && d.f === 'client_name' && !String(v).trim()) { n.value = rowOf('projects', d.id).client_name || ''; return S.toast(t('errName')); }
  if (d.t === 'settings' && d.f === 'review_url' && v) { v = v.trim(); if (!/^https:\/\/[^\s]+$/i.test(v)) { S.toast(t('revUrlErr')); n.setAttribute('aria-invalid', 'true'); S.shake(n); return n.focus(); } n.removeAttribute('aria-invalid'); }
  if (d.t === 'settings' && d.f === 'notify_email' && v) { if (!S.emailOk(v)) { S.toast(t('errEmail')); n.setAttribute('aria-invalid', 'true'); S.shake(n); return n.focus(); } v = v.trim().toLowerCase(); n.value = v; n.removeAttribute('aria-invalid'); }
  if (d.f === 'share_pct') { v = Math.min(100, Math.max(0, +v || 0)); n.value = v; }
  if (d.t === 'projects' && d.f === 'title' && !String(v).trim()) { n.value = rowOf('projects', d.id).title || ''; return n.focus(); }
  const sp = save(d.t, d.id, d.f, v); lastSave = sp; const okSaved = await sp;
  if (okSaved && d.t === 'settings' && setOpen) return; // en una página de Ajustes: no repintar, así el toque en Regresar no se pierde
  if (okSaved && (n.type !== 'text' || d.t === 'projects' || /category|title/.test(d.f) && ctab !== 'progress') && n.tagName !== 'TEXTAREA') render();
});

app.addEventListener('input', e => {
  // PIN: solo numeros y entra solo al llegar a 6
  if (e.target.id === 'pin') { const v = e.target.value.replace(/\D/g, '').slice(0, 6); if (v !== e.target.value) e.target.value = v; if (v.length === 6 && !busy) $('#pinf').requestSubmit(); }
});
app.addEventListener('focusout', e => {
  const n = e.target; if (n.id === 'np-phone' || n.id === 'np-phone2') n.value = S.fmtPhone(n.value);
});
app.addEventListener('submit', async e => {
  e.preventDefault(); const id = e.target.id, sb = e.target.querySelector('[type=submit]');
  if (id !== 'loginf' && id !== 'pinf') { if (sb && sb.disabled) return; if (sb) sb.disabled = true; }
  try {
    if (id === 'pinf') {
      const pin = $('#pin').value.replace(/\D/g, ''); if (busy) return;
      if (pin.length !== 6) { err = t('pinShort'); return render(); }
      busy = true; err = ''; render();
      try { await API.pinSignIn(pin); await loadAll(); view = 'home'; busy = false; const h = location.hash.slice(1); if (h && B.some(b => b.project.id === h)) return openProject(h); }
      catch (x) { err = x.code === 'wrong_pin' ? t('pinWrong') : x.code === 'locked' ? t('pinLocked') : t('pinErr'); view = 'login'; }
      busy = false; render(); const pi = $('#pin'); if (pi) pi.focus(); return;
    }
    if (id === 'loginf') {
      lastEmail = $('#em').value.trim(); const pw = $('#pw').value; busy = true; err = ''; render();
      try { await API.signIn(lastEmail, pw); await loadAll(); view = 'home'; const h = location.hash.slice(1); busy = false; if (h && B.some(b => b.project.id === h)) return openProject(h); }
      catch (x) { err = x.message; view = 'login'; }
      busy = false; return render();
    }
    if (id === 'newpf') {
      const v = k => $('#np-' + k).value.trim(), errs = [];
      document.querySelectorAll('.npf .ferr').forEach(x => x.textContent = ''); document.querySelectorAll('.npf [aria-invalid]').forEach(x => x.removeAttribute('aria-invalid'));
      if (!v('name') || v('name').split(/\s+/).length < 2 && v('name').length < 3) errs.push(['name', 'errName']);
      if (!S.phoneOk(v('phone'))) errs.push(['phone', 'errPhone']);
      if (!S.emailOk(v('email'))) errs.push(['email', 'errEmail']);
      if (v('phone2') && !S.phoneOk(v('phone2'))) errs.push(['phone2', 'errPhone']);
      if (errs.length) {
        errs.forEach(([k, m]) => { const n = $('#np-' + k); n.setAttribute('aria-invalid', 'true'); S.shake(n); const e = $('#err-' + k); if (e) e.textContent = t(m); else S.toast(t(m)); });
        return $('#np-' + errs[0][0]).focus();
      }
      const svc = $('#np-service').value;
      const title = v('title') || `${t('svc_' + svc)} · ${v('name').split(/\s+/).slice(0, 2).join(' ')}`;
      const p = await API.insert('projects', { title, client_name: v('name'), client_phone: S.fmtPhone(v('phone')), client_phone2: v('phone2') ? S.fmtPhone(v('phone2')) : '', client_email: v('email').toLowerCase(), address: v('address'), service: svc, details: v('details'), status: $('#np-status').value });
      creating = false; B.unshift(blank(p)); ctab = 'project'; return openProject(p.id);
    }
    if (id === 'buyf') {
      const desc = $('#xe-desc').value.trim(), amount = +$('#xe-amt').value || 0, mat = $('#xe-mat').value, f = $('#xe-file').files[0];
      if (!desc && !amount) return $('#xe-desc').focus();
      const date = $('#xe-date').value || S.today(), btn = e.target.querySelector('[type=submit]'); btn.disabled = true; btn.textContent = t('saving');
      let receipt = null;
      if (f) { const blob = await S.compress(f); receipt = await API.upload('receipts', `${cur.project.id}/${S.uid()}.${blob.type === 'application/pdf' ? 'pdf' : 'jpg'}`, blob); }
      const m = cur.materials.find(x => x.id === mat);
      let row;
      let bid = $('#xe-cat').value || null;
      if (bid === '__mat' || bid === '__lab') { const nb = await API.insert('budget', { project_id: cur.project.id, category: bid === '__lab' ? (S.L === 'en' ? 'Labor' : 'Mano de obra') : (S.L === 'en' ? 'Materials' : 'Materiales'), amount: 0, sort: cur.budget.length + 1 }); cur.budget.push(nb); bid = nb.id; }
      try { row = await API.insert('expenses', { project_id: cur.project.id, description: desc || (m ? m.name : ''), amount, spent_on: date, budget_id: bid, vendor: $('#xe-store').value.trim(), receipt }); }
      catch (x) { if (receipt) API.removeFiles('receipts', [receipt]).catch(() => {}); throw x; }
      cur.expenses.push(row);
      if (m) Object.assign(m, await API.update('materials', m.id, { purchased: true, purchased_on: date }));
      expOpen = false; render(); S.toast(t('buyOk'), async () => { await API.remove('expenses', row.id); cur.expenses = cur.expenses.filter(x => x.id !== row.id); render(); });
    }
    if (id === 'payf') {
      const amount = +$('#xp-amt').value || 0; if (!amount) return $('#xp-amt').focus();
      const row = await API.insert('payments', { project_id: cur.project.id, amount, paid_on: $('#xp-date').value || S.today(), note: $('#xp-note').value.trim() });
      cur.payments.push(row); render(); S.toast(t('payOk'), async () => { await API.remove('payments', row.id); cur.payments = cur.payments.filter(x => x.id !== row.id); render(); });
    }
    if (id === 'visitf') {
      const l = leads.find(x => x.id === e.target.dataset.id), v = $('#vf-at').value; if (!v) return $('#vf-at').focus();
      const at = new Date(v); if (isNaN(at)) return $('#vf-at').focus();
      Object.assign(l, await API.update('leads', l.id, { visit_at: at.toISOString(), visit_note: $('#vf-note').value.trim().slice(0, 200), status: l.status === 'new' ? 'contacted' : l.status }));
      visitFor = null; render(); S.toast(t('visitSaved'));
    }
    if (id === 'msgf') {
      const body = $('#rp').value.trim(); if (!body) return;
      cur.comments.push(await API.insert('comments', { project_id: cur.project.id, author: 'contractor', name: settings.contact_name || '', body, seen: true })); render(); $('#rp')?.focus();
    }
  } catch (x) { fail(x); render(); }
  finally { if (sb && id !== 'loginf') sb.disabled = false; }
});

app.addEventListener('input', e => {
  const n = e.target; if (!n.getAttribute || n.getAttribute('aria-invalid') !== 'true') return;
  const key = (n.dataset.f || n.id || ''), v = n.value || '', tel = n.type === 'tel' || /phone/.test(key), em = n.type === 'email' || /email/.test(key);
  if (tel ? S.phoneOk(v) : em ? S.emailOk(v) : v.trim()) { n.removeAttribute('aria-invalid'); const er = n.id && document.getElementById('err-' + n.id.replace(/^np-/, '')); if (er) er.textContent = ''; }
});

['pointerdown', 'mousedown'].forEach(ev => app.addEventListener(ev, e => { if (e.target.closest('[data-edcancel]')) e.preventDefault(); }));
document.addEventListener('keydown', e => { if (e.key === 'Escape' && view === 'project' && ctab === 'project' && !document.querySelector('dialog[open], .sheet, [role=dialog]')) { e.preventDefault(); leaveEdit(false); } });
app.addEventListener('click', async e => {
  if (window.SonecQuick && SonecQuick.click(e)) return;
  const b = e.target.closest('button'); if (!b || (b.type === 'submit' && b.form) || b.dataset.busy) return; const d = b.dataset;
  if (d.sendrcpt) { sendRcpt(d.sendrcpt); return; }
  if (d.td) { const x = TODAY[+d.td]; if (x) runTodo(x, x.b); return; }
  if (d.nx) { const x = S.todo(cur, 'owner')[+d.nx]; if (x) runTodo(x, null); return; }
  if ('edcancel' in d) { leaveEdit(true); return; }
  if ('eddone' in d) { leaveEdit(false); return; }
  if (d.stepdone) { const st = cur.steps.find(s => s.id === d.stepdone); if (st) stepDone(st.id, !st.done); return; }
  if ('stepedit' in d) { stepEdit = !stepEdit; render(); return; }
  if ('xopen' in d) { expOpen = true; render(); $('#xform')?.scrollIntoView({ block: 'start', behavior: 'smooth' }); $('#xe-file')?.focus({ preventScroll: true }); return; }
  if ('xclose' in d) { expOpen = false; render(); return; }
  if ('xedit' in d) { expEdit = !expEdit; render(); return; }
  if ('goexp' in d) { ctab = 'money'; expOpen = true; render(); window.scrollTo(0, 0); setTimeout(() => { const f = $('#xe-desc'); if (f) { f.scrollIntoView({ block: 'center' }); f.focus({ preventScroll: true }); } }, 80); return; }
  if ('paysheet' in d) { paySheet(d.paysheet || null, b); return; }
  if (d.setopen) { setOpen = d.setopen; render(); window.scrollTo(0, 0); $('#set-h')?.focus(); return; }
  if ('setback' in d) { const k = setOpen; setOpen = null; render(); document.querySelector(`[data-setopen="${k}"]`)?.focus(); return; }
  if ('msedit' in d) { msEdit = !msEdit; render(); return; }
  if ('inshow' in d) { S.installSheet('admin', true); return; }
  if (d.cgroup) { const k = lastInGroup[d.cgroup] || TABGROUPS[d.cgroup][0]; if (k === 'project' && ctab !== 'project') { editFrom = ctab; editSnap = null; } return S.vt ? S.vt(() => { ctab = k; render(); window.scrollTo(0, 0); }) : (ctab = k, render(), window.scrollTo(0, 0)); }
  if (d.loginmode) { loginMode = d.loginmode; err = ''; render(); const f = $(loginMode === 'pin' ? '#pin' : '#em'); if (f) f.focus(); return; }
  const guard = !(d.lang || d.ctab || d.photo || d.rc || d.nav || 'home' in d || 'print' in d);
  if (guard) { b.dataset.busy = '1'; b.disabled = true; }
  try {
    if (d.lang) { S.setLang(d.lang); render(); }
    else if (d.stripe) { b.disabled = true; try { const r = await API.stripeConnect(d.stripe); if (r && r.url) { location.href = r.url; return; } } catch (er) { S.toast(t('stOff')); } b.disabled = false; }
    else if (d.nav) { const to = d.nav; if (to === 'settings') { loadStripe(); if (setOpen) { setOpen = null; if (view === to) return render(); } } if (view === to) { scrollTo({ top: 0, behavior: 'smooth' }); return; } S.vt(() => { view = to; cur = null; creating = false; try { history.replaceState(null, '', location.pathname); } catch (_) {} render(); scrollTo(0, 0); }); }
    else if ('logout' in d) { await API.signOut(); try { localStorage.removeItem(CACHE_K); } catch (_) {} B = []; cur = null; view = 'login'; render(); }
    else if ('hideinstall' in d) { try { localStorage.setItem('sonec-noinstall', '1'); } catch (_) {} render(); }
    else if (d.visit) { visitFor = d.visit; render(); $('#vf-at')?.focus(); }
    else if ('visitcancel' in d) { visitFor = null; render(); }
    else if (d.visitdel) { const l = leads.find(x => x.id === d.visitdel); Object.assign(l, await API.update('leads', l.id, { visit_at: null, visit_note: '' })); visitFor = null; render(); S.toast(t('visitRemoved')); }
    else if (d.visitmsg) { const l = leads.find(x => x.id === d.visitmsg); contactLead(l, leadText(l, 'visit')); }
    else if (d.follow) {
      const l = leads.find(x => x.id === d.follow); contactLead(l, leadText(l, 'follow'));
      Object.assign(l, await API.update('leads', l.id, { followed_up_at: new Date().toISOString(), status: l.status === 'new' ? 'contacted' : l.status })); render(); S.toast(t('followDone'));
    }
    else if (d.leadst) { const [id, st] = d.leadst.split(':'); const l = leads.find(x => x.id === id); const patch = { status: st }; if (st === 'quoted') patch.followed_up_at = new Date().toISOString(); Object.assign(l, await API.update('leads', id, patch)); render(); if (st === 'quoted') setTimeout(() => document.querySelector(`[data-id="${id}"][data-f="quote_amount"]`)?.focus(), 30); }
    else if (d.leadp) {
      const l = leads.find(x => x.id === d.leadp);
      const p = await API.insert('projects', { title: l.service || (S.L === 'es' ? 'Nuevo proyecto' : 'New project'), client_name: l.name, client_phone: S.fmtPhone(l.phone), client_email: (l.email || '').toLowerCase(), address: l.city, details: l.message || '', status: 'estimate_sent' });
      Object.assign(l, await API.update('leads', l.id, { status: 'won', project_id: p.id }));
      const nb = blank(p);
      if (l.message) { try { nb.comments.push(await API.insert('comments', { project_id: p.id, author: 'client', name: l.name, body: l.message, seen: true })); } catch (_) {} }
      B.unshift(nb); ctab = 'project'; openProject(p.id);
    }
    else if ('push' in d) {
      if (!window.PWAKit) { S.toast(t('pushNo')); return; }
      let key = null; try { key = await API.pushKey(); } catch (_) {}
      if (!key) { S.toast(t('pushNo')); return; }
      const r = await PWAKit.subscribePush(key, sub => API.savePush(sub, S.L));
      if (r.ok) { pushSt = 'on'; render(); S.toast(t('pushDone')); }
      else if (r.reason === 'denied') S.toast(t('pushDenied'));
      else if (r.reason !== 'ios-needs-home-screen') S.toast(t('pushNo'));
    }
    else if ('nopush' in d) { try { localStorage.setItem('sonec-nopush', '1'); } catch (_) {} render(); }
    else if ('biz' in d) { view = 'biz'; render(); scrollTo(0, 0); }
    else if ('bizback' in d || 'bizhome' in d) { view = 'bizhome' in d ? 'leads' : 'home'; render(); if ('bizhome' in d) document.querySelector('.co.stale')?.scrollIntoView({ block: 'center' }); else scrollTo(0, 0); }
    else if (d.bizper) { S.biz.state.per = d.bizper; render(); }
    else if (d.tax) { const b = e.target.closest('button'); b.disabled = true; try { await S.biz.exportTax(d.tax, B, settings); } catch (x) { fail(x); } finally { b.disabled = false; } }
    else if (d.open) { const id = d.open; S.vt(() => { ctab = 'dash'; openProject(id); }, '.phead .titleinp', b.querySelector('h3')); }
    else if ('home' in d) { const back = cur && cur.project.id; S.vt(() => { view = 'home'; cur = null; try { history.replaceState(null, '', location.pathname); } catch (_) {} render(); scrollTo(0, 0); }, back ? `[data-open="${back}"] h3` : null, document.querySelector('.phead .titleinp')); }
    else if (d.ctab) { if (d.ctab === 'project' && ctab !== 'project') { editFrom = ctab; editSnap = null; } ctab = d.ctab; if (d.focus) setTimeout(() => { const f = document.querySelector(`[data-t="projects"][data-f="${d.focus}"]`); if (f) { f.scrollIntoView({ block: 'center' }); f.focus(); } }, 30); if (ctab === 'messages' && unseen(cur)) { await API.markSeen(cur.project.id); cur.comments.forEach(c => c.seen = true); } S.vt(() => { render(); scrollTo(0, 0); }); }
    else if ('newp' in d) { creating = true; render(); $('#newpf')?.scrollIntoView({ block: 'start' }); $('#np-name')?.focus(); }
    else if ('cancelnew' in d) { creating = false; render(); }
    else if (d.pf) { pfilter = d.pf; render(); }
    else if ('sample' in d) { b.disabled = true; const id = await makeSample(); ctab = 'dash'; openProject(id); }
    else if (d.add) {
      const tb = d.add, row = await API.insert(tb, { project_id: cur.project.id, sort: cur[tb].length, ...DEF[tb]() });
      cur[tb].push(row); render(); document.querySelector(`[data-id="${row.id}"]:not([type=checkbox]):not(select)`)?.focus();
    }
    else if (d.del) {
      const [tb, id] = d.del.split(':'), row = rowOf(tb, id); await API.remove(tb, id);
      cur[tb] = cur[tb].filter(r => r.id !== id); render();
      const files = tb === 'updates' ? ['photos', row.photos || []] : tb === 'expenses' && row.receipt ? ['receipts', [row.receipt]] : tb === 'documents' && row.file ? ['docs', [row.file]] : null;
      const tm = files && files[1].length ? setTimeout(() => API.removeFiles(files[0], files[1]).catch(er => console.warn('cleanup', er)), 6000) : null;
      S.toast(t('removed'), async () => { clearTimeout(tm); try { cur[tb].push(await API.insert(tb, row)); render(); } catch (x) { fail(x); } });
    }
    else if ('rotate' in d) {
      const tok = Array.from(crypto.getRandomValues(new Uint8Array(18)), x => x.toString(16).padStart(2, '0')).join('');
      if (await save('projects', cur.project.id, 'client_token', tok)) { render(); S.toast(t('rotated')); }
    }
    else if (d.sendco) { await save('change_orders', d.sendco, 'status', 'pending'); render(); }
    else if ('post' in d) {
      const body = $('#nu').value.trim(); if (!body && !pending.length) return $('#nu').focus();
      b.disabled = true; b.textContent = t('uploading');
      const photos = [];
      try {
        for (const f of pending) { const blob = await S.compress(f); photos.push(await API.upload('photos', `${cur.project.id}/${S.uid()}.jpg`, blob)); }
        cur.updates.push(await API.insert('updates', { project_id: cur.project.id, body, photos }));
      } catch (x) { API.removeFiles('photos', photos).catch(() => {}); b.textContent = t('postUpd'); throw x; }
      pending = []; render();
    }
    else if (d.photo) S.lightbox(d.photo);
    else if (d.rc) { const f = $('#rcfile'); f.dataset.id = d.rc; f.value = ''; f.click(); }
    else if (d.rcv) { const w = window.open('', '_blank'); const u = await API.receiptUrl(d.rcv); if (w) w.location = u; else location.href = u; }
    else if ('print' in d) S.printEstimate(cur, settings);
    else if (d.inv) await billDoc('invoice', d.inv);
    else if (d.rcpt) await billDoc('receipt', d.rcpt);
    else if (d.rcptfile) { const u = await API.signUrl('docs', d.rcptfile); if (u) window.open(u, '_blank', 'noopener'); }
    else if (d.doc === 'estimate') { await S.docs.download('estimate', S.docs.snapshot(cur, settings, docLang || S.L)); }
    else if (d.mkdoc) {
      const lang = docLang || S.L;
      const contract = cur.documents.filter(x => x.kind === 'contract' && x.status !== 'void' && x.snapshot && x.snapshot.items).sort((x, y) => String(y.created_at).localeCompare(String(x.created_at)))[0];
      const snap = d.mkdoc === 'contract' ? S.docs.snapshot(cur, settings, lang) : S.docs.completionSnapshot(cur, settings, lang, contract);
      const row = await API.insert('documents', { project_id: cur.project.id, kind: d.mkdoc, lang, snapshot: snap, total: snap.totals.tot, status: 'draft' });
      cur.documents.push(row); render(); await S.docs.download(d.mkdoc, snap); S.toast(t('docMade'));
    }
    else if (d.copylink) { try { await navigator.clipboard.writeText(d.copylink); copied(b); } catch (_) { prompt(t('copy'), d.copylink); } }
    else if (d.dlsigned) { const x = cur.documents.find(y => y.id === d.dlsigned); const w = window.open('', '_blank'); API.signUrl('docs', x.file).then(u => { if (w) { w.opener = null; w.location = u; } else window.open(u, '_blank', 'noopener'); }); }
    else if (d.upsigned || 'updoc' in d) { const f = $('#docfile'); f.dataset.id = d.upsigned || ''; f.dataset.kind = d.upsigned ? '' : $('#upkind').value; f.value = ''; f.click(); }
    else if (d.dl) { const x = cur.documents.find(y => y.id === d.dl); await S.docs.download(x.kind, S.docs.withSig(x)); }
    else if ('copy' in d) { try { await navigator.clipboard.writeText($('#clink').textContent); copied(b); } catch (_) { getSelection().selectAllChildren($('#clink')); } }
    else if ('dup' in d) { b.disabled = true; const id = await duplicate(cur); S.toast(t('dupOk')); ctab = 'project'; openProject(id); }
    else if ('delp' in d) {
      if (!/^(ELIMINAR|DELETE)$/i.test($('#delc').value.trim())) return $('#delc').focus();
      const pid = cur.project.id;
      for (const bk of ['photos', 'receipts', 'docs']) { try { await API.removeFiles(bk, await API.listFolder(bk, pid)); } catch (er) { console.warn('cleanup', er); } }
      await API.remove('projects', pid); B = B.filter(x => x !== cur); cur = null; view = 'home'; try { history.replaceState(null, '', location.pathname); } catch (_) {} render();
    }
  } catch (x) { fail(x); render(); }
  finally { if (guard) { delete b.dataset.busy; b.disabled = false; } }
});

$('#docfile').addEventListener('change', async e => {
  const f = e.target.files[0], id = e.target.dataset.id, kind = e.target.dataset.kind; if (!f) return;
  if (!/pdf$/i.test(f.type) && !/\.pdf$/i.test(f.name) || f.size > 20 * 1024 * 1024) return S.toast(t('pdfOnly'));
  try {
    setDot(t('uploading'));
    const path = await API.upload('docs', `${cur.project.id}/${S.uid()}.pdf`, new Blob([f], { type: 'application/pdf' }));
    if (id) {
      const x = cur.documents.find(y => y.id === id), old = x.file;
      Object.assign(x, await API.update('documents', id, { file: path, status: 'signed', signed_on: x.signed_on || S.today() }));
      if (old) API.removeFiles('docs', [old]).catch(() => {});
    } else {
      const c = S.calc(cur);
      cur.documents.push(await API.insert('documents', { project_id: cur.project.id, kind, lang: S.L, snapshot: { uploaded: true, name: f.name, created: new Date().toISOString(), totals: { tot: c.tot } }, total: c.tot, status: 'signed', signed_on: S.today(), file: path }));
    }
    setDot(t('saved') + ' ✓'); render(); S.toast(t('savedSigned'));
  } catch (x) { fail(x); }
});
$('#rcfile').addEventListener('change', async e => {
  const f = e.target.files[0], id = e.target.dataset.id; if (!f || !id) return;
  try { setDot(t('uploading')); const blob = await S.compress(f); const path = await API.upload('receipts', `${cur.project.id}/${S.uid()}.${blob.type === 'application/pdf' ? 'pdf' : 'jpg'}`, blob); await save('expenses', id, 'receipt', path); render(); }
  catch (x) { fail(x); }
});

function blank(p) { const b = { project: p }; API.CHILD.forEach(t => b[t] = []); return b; }
async function copyRows(tb, from, pid, map) { const rows = from.map(r => { const x = { ...map(r), project_id: pid }; delete x.id; delete x.created_at; return x; }); return API.insertMany(tb, rows); }
async function duplicate(src) {
  const s = src.project, p = await API.insert('projects', { title: `${s.title} ${t('copySuffix')}`, status: 'estimate_sent', tax_rate: s.tax_rate });
  const b = blank(p);
  b.items = await copyRows('items', src.items, p.id, r => r);
  b.materials = await copyRows('materials', src.materials, p.id, r => ({ ...r, purchased: false, purchased_on: null }));
  b.steps = await copyRows('steps', src.steps, p.id, r => ({ ...r, done: false, due_date: null }));
  b.budget = await copyRows('budget', src.budget, p.id, r => r);
  b.milestones = await copyRows('milestones', src.milestones, p.id, r => r);
  B.unshift(b); return p.id;
}
async function makeSample() {
  const d0 = new Date(), dd = n => new Date(d0.getTime() + n * 864e5).toISOString().slice(0, 10);
  const p = await API.insert('projects', { title: 'Remodelación de cocina', client_name: 'Familia Rivera (ejemplo)', address: '1450 N Valley View Dr, Lehi, UT', start_date: dd(-18), end_date: dd(28), status: 'progress', tax_rate: 7.25 });
  const b = blank(p), pid = p.id, many = (tb, rows) => API.insertMany(tb, rows.map((r, i) => ({ ...r, project_id: pid, sort: i })));
  const I = (description, kind, qty, price) => ({ description, kind, qty, price });
  [b.items, b.materials, b.steps, b.budget, b.milestones] = await Promise.all([
    many('items', [I('Demolición y retiro de gabinetes y piso', 'lab', 1, 1850), I('Gabinetes shaker blancos', 'mat', 22, 270), I('Instalación de gabinetes', 'lab', 22, 115), I('Cubierta de cuarzo Calacatta (pie²)', 'mat', 58, 45), I('Fabricación e instalación de cuarzo (pie²)', 'lab', 58, 23), I('Piso LVP roble claro (pie²)', 'mat', 240, 3.5), I('Instalación de piso (pie²)', 'lab', 240, 3), I('Azulejo subway, adhesivo y boquilla', 'mat', 1, 450), I('Instalación de backsplash', 'lab', 1, 1000), I('Luces LED, cable y contactos', 'mat', 1, 600), I('Electricista: 6 luces empotradas', 'lab', 1, 1600), I('Fregadero y llave', 'mat', 1, 560), I('Plomería: fregadero y llave', 'lab', 1, 420), I('Pintura y primer', 'mat', 1, 250), I('Pintura de paredes y techo', 'lab', 1, 850)]),
    many('materials', [{ name: 'Gabinetes shaker blancos', qty: 22, unit: 'pzas', purchased: true, purchased_on: dd(-8) }, { name: 'Losa de cuarzo Calacatta', qty: 2, unit: 'losas', purchased: true, purchased_on: dd(-7) }, { name: 'Piso LVP roble claro', qty: 260, unit: 'pie²', purchased: true, purchased_on: dd(-12) }, { name: 'Azulejo subway 3x6', qty: 45, unit: 'pie²' }, { name: 'Luces empotradas LED 6"', qty: 6, unit: 'pzas', purchased: true, purchased_on: dd(-14) }, { name: 'Fregadero de acero inoxidable', qty: 1, unit: 'pza' }, { name: 'Llave de cocina extraíble', qty: 1, unit: 'pza' }, { name: 'Pintura y primer', qty: 4, unit: 'galones' }]),
    many('steps', [{ title: 'Firma del estimado y anticipo', done: true, due_date: dd(-23) }, { title: 'Demolición y retiro de escombros', done: true, due_date: dd(-16) }, { title: 'Electricidad y plomería en bruto', done: true, due_date: dd(-10) }, { title: 'Instalación de piso LVP', done: true, due_date: dd(-6) }, { title: 'Instalación de gabinetes', due_date: dd(3) }, { title: 'Medición e instalación de cuarzo', due_date: dd(12) }, { title: 'Backsplash, fregadero y llave', due_date: dd(19) }, { title: 'Pintura, detalles y revisión final', due_date: dd(27) }]),
    many('budget', [{ category: 'Materiales', amount: 11500 }, { category: 'Mano de obra', amount: 6500 }, { category: 'Subcontratistas', amount: 2400 }, { category: 'Permisos y basura', amount: 650 }]),
    many('milestones', [{ label: 'Anticipo al firmar (30%)', amount: 6700 }, { label: 'Al terminar piso y gabinetes (30%)', amount: 6700 }, { label: 'Al instalar cuarzo (25%)', amount: 5600 }, { label: 'Al entregar (saldo)', amount: 3369.63 }])
  ]);
  const bid = n => b.budget.find(x => x.category === n)?.id || null;
  const E = (spent_on, description, category, vendor, amount) => ({ project_id: pid, spent_on, description, budget_id: bid(category), vendor, amount });
  [b.expenses, b.payments, b.updates, b.change_orders] = await Promise.all([
    API.insertMany('expenses', [E(dd(-6), 'Ayudantes, semana 2', 'Mano de obra', 'Nómina', 1400), E(dd(-7), 'Losa de cuarzo Calacatta (2)', 'Materiales', 'MSI Stone', 2650), E(dd(-8), 'Gabinetes shaker blancos (22)', 'Materiales', 'Home Depot', 5940), E(dd(-10), 'Electricista: cableado en bruto', 'Subcontratistas', 'Subcontrato', 1200), E(dd(-10), 'Plomero: líneas del fregadero', 'Subcontratistas', 'Subcontrato', 650), E(dd(-12), 'Piso LVP roble claro', 'Materiales', 'Floor & Decor', 780), E(dd(-13), 'Ayudantes, semana 1', 'Mano de obra', 'Nómina', 1400), E(dd(-14), 'Luces empotradas LED (6)', 'Materiales', 'Home Depot', 168), E(dd(-17), 'Contenedor de basura 15 yd', 'Permisos y basura', 'Waste Mgmt', 420)]),
    API.insertMany('payments', [{ project_id: pid, paid_on: dd(-23), note: 'Anticipo 30%', amount: 6700 }, { project_id: pid, paid_on: dd(-6), note: 'Segundo pago: piso terminado', amount: 5000 }]),
    API.insertMany('updates', [{ project_id: pid, body: 'Inspección de electricidad aprobada. Las 6 luces empotradas ya tienen cableado.' }, { project_id: pid, body: 'El piso quedó instalado. Esta semana llegan los gabinetes.' }]),
    API.insertMany('change_orders', [{ project_id: pid, title: 'Isla de cocina con tomacorriente', details: 'Gabinete base de 6 pies, cubierta de cuarzo y un tomacorriente nuevo.', kind: 'mat', amount: 1850, status: 'pending' }])
  ]);
  B.unshift(b); return pid;
}

/* ---------- acciones rapidas y voz (quick.js) ---------- */
if (window.SonecQuick) {
  SonecQuick.ctx = () => B;
  SonecQuick.go = dest => {
    if (dest.nav) { if (dest.nav === 'settings') { loadStripe(); setOpen = null; } view = dest.nav; cur = null; creating = false; try { history.replaceState(null, '', location.pathname); } catch (_) {} render(); return scrollTo(0, 0); }
    ctab = dest.tab || 'dash'; openProject(dest.project); SonecQuick.focus(dest.sel);
  };
}
/* ---------- start ---------- */
(async function boot() {
  if (!API.ready) { view = 'setup'; return render(); }
  API.onAuth && API.onAuth(s => { if (!s && view !== 'login' && view !== 'boot') { view = 'login'; render(); } });
  try {
    const s = await API.session();
    if (!s) { view = 'login'; return render(); }
    const c = myCache(s.user && s.user.id);
    if (c && navigator.onLine !== false) {
      ({ settings, B, leads } = c); view = 'home'; refreshing = true;
      const h0 = location.hash.slice(1); if (h0 && B.some(b => b.project.id === h0)) openProject(h0); else render();
      checkPush();
      return freshInBackground();
    }
    await loadAll(); view = 'home';
    checkPush();
    const h = location.hash.slice(1); if (h && B.some(b => b.project.id === h)) return openProject(h);
    render();
  } catch (x) { err = x.message; view = 'login'; render(); }
})();
addEventListener('hashchange', () => { const h = location.hash.slice(1); if (h && ['home', 'project', 'biz', 'leads', 'settings'].includes(view) && B.some(b => b.project.id === h) && (!cur || cur.project.id !== h)) { ctab = 'dash'; openProject(h); } });
document.addEventListener('visibilitychange', async () => {
  if (document.visibilityState !== 'visible' || view !== 'home') return;
  try { await loadAll(); render(); } catch (_) {}
});
}

/* copy button: the label morphs into a check and "Copied", the button grows to fit, then goes back */
function copied(b) {
  if (!b || b.dataset.cp) { S.toast(t('copied')); return; }
  const w0 = b.offsetWidth, old = b.innerHTML;
  b.dataset.cp = '1'; b.style.width = w0 + 'px';
  b.innerHTML = `<svg class="ck" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M5 12.5l4.2 4.2L19 7" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg> ${t('copied')}`;
  b.classList.add('copied'); b.setAttribute('aria-live', 'polite');
  const w1 = Math.max(w0, b.scrollWidth + 4);
  requestAnimationFrame(() => { b.style.width = w1 + 'px'; });
  setTimeout(() => { b.classList.remove('copied'); b.innerHTML = old; b.style.width = w0 + 'px'; setTimeout(() => { b.style.width = ''; delete b.dataset.cp; }, 260); }, 1800);
}
