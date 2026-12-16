{
const S = SONEC, t = S.t, esc = S.esc, money = S.money, fdate = S.fdate, $ = q => document.querySelector(q), app = $('#app');
const tok = new URLSearchParams(location.search).get('p') || '';
const qTab = new URLSearchParams(location.search).get('tab') || '';
let b = null, contact = {}, state = 'loading', tab = 'overview', mf = 'all', sending = false, signFor = null, pad = null;
let sib = null, hub = false, curTok = tok;
const hashTok = () => decodeURIComponent(location.hash.slice(1) || '');
if (hashTok()) curTok = hashTok();
let payFor = null, paying = false;
let myName = ''; try { myName = localStorage.getItem('sonec-name') || ''; } catch (_) {}
S.setLang(S.L);
let NEED = [];
const SEEN = {}, STORIED = {}; // last visit per project (read once per page load) and whether the story already showed
if (qTab) tab = qTab;
let visits = 0; try { visits = +(localStorage.getItem('sonec-visits') || 0) + 1; localStorage.setItem('sonec-visits', String(visits)); } catch (_) {}
const keepName = v => { myName = v; try { localStorage.setItem('sonec-name', v); } catch (_) {} };

function shell(inner) { return S.header() + inner; }
function message(txt, retry) { return shell(`<div class="center"><div class="box">${S.MARK('l')}<p class="sub" style="font-size:18px;margin-top:16px">${esc(txt)}</p>${retry ? `<button class="primary" data-reload>${t('retry')}</button>` : ''}</div></div>`); }

// 5 pestanas arriba; Dinero y Obra tienen un selector corto adentro.
const CGROUPS = { overview: ['overview'], work: ['updates', 'steps', 'materials'], money: ['pays', 'estimate', 'changes'], docs: ['docs'], messages: ['messages'] };
const cgOf = k => Object.keys(CGROUPS).find(g => CGROUPS[g].includes(k)) || 'overview';
const cgLast = {};
function page() {
  const p = b.project, c = S.calc(b), C = 2 * Math.PI * 80, pend = b.change_orders.filter(x => x.status === 'pending').length, toSign = (b.documents || []).filter(x => x.status === 'sent' && !x.file && x.snapshot && x.snapshot.items && x.snapshot.via !== 'docusign').length;
  const secs = { overview, estimate, pays, changes, materials, steps, updates, messages, docs };
  if (!secs[tab]) tab = 'overview';
  const g = cgOf(tab); cgLast[g] = tab;
  const gl = { overview: t('overview'), money: t('cnTabMoney'), work: t('cnTabWork'), docs: t('docs'), messages: t('messages') };
  const gBadge = k => k === 'money' && pend ? `<span class="badge">${pend}</span>` : k === 'docs' && toSign ? `<span class="badge">${toSign}</span>` : '';
  const sub = CGROUPS[g].length > 1 ? `<div class="subseg" role="group" aria-label="${esc(gl[g])}">${CGROUPS[g].map(k => `<button data-tab="${k}" aria-pressed="${tab === k}" class="${tab === k ? 'on' : ''}">${k === 'updates' ? t('cnTabHist') : t(k)}${k === 'changes' && pend ? `<span class="badge">${pend}</span>` : ''}</button>`).join('')}</div>` : '';
  const dates = [p.start_date && `${t('start')}: ${fdate(p.start_date)}`, p.end_date && `${t('end')}: ${fdate(p.end_date)}`].filter(Boolean).join(' · ');
  return shell(`${switcher()}<section class="hero hero-c"><div class="wrap"><div class="hc-txt"><div class="who">${esc(p.client_name)}</div><h1>${esc(p.title)}</h1>
  <div class="hc-meta"><span class="chip">${t('st_' + p.status)}</span>${dates ? `<small>${esc(dates)}</small>` : ''}</div></div>
  <div class="ring ring-s" role="img" aria-label="${c.pct}% ${t('done')}"><svg viewBox="0 0 190 190"><defs><linearGradient id="rg"><stop offset="0" stop-color="#c9682e"/><stop offset="1" stop-color="#f3a26a"/></linearGradient></defs><circle cx="95" cy="95" r="80" fill="none" stroke="#2a2a2e" stroke-width="16"/><circle cx="95" cy="95" r="80" fill="none" stroke="url(#rg)" stroke-width="16" stroke-linecap="round" stroke-dasharray="${C}" stroke-dashoffset="${C * (1 - c.pct / 100)}"/></svg><div><b>${c.pct}%</b><small>${t('done')}</small></div></div></div></section>
  <nav class="tabs ctabs" aria-label="${esc(p.title)}"><div class="wrap">${Object.keys(CGROUPS).map(k => `<button data-cg="${k}" class="${g === k ? 'on' : ''}"${g === k ? ' aria-current="page"' : ''}>${gl[k]}${gBadge(k)}</button>`).join('')}</div></nav>
  <main tabindex="-1"><div class="wrap">${sub}${secs[tab](c)}</div></main><footer><div>© ${esc(contact.company || 'Grupo Sonec')}</div><button data-reload>${t('refresh')}</button></footer>`);
}

const lastName = n => (n || '').replace(/\s*\(.*\)\s*$/, '').replace(/^familia\s+/i, '').trim().split(/\s+/)[0] || '';
function sibCalc(x) {
  const d = x.d, bb = { project: d.project, items: d.items, materials: d.materials, steps: d.steps, payments: d.payments, milestones: d.milestones, change_orders: d.change_orders };
  const c = S.calc(bb), toSign = (d.documents || []).filter(y => y.status === 'sent' && !y.file && y.snapshot && y.snapshot.items && y.snapshot.via !== 'docusign').length;
  const pend = d.change_orders.filter(y => y.status === 'pending').length;
  let acc = 0, nextPay = null; for (const m of (d.milestones || []).slice().sort((a, b) => a.sort - b.sort)) { acc += +m.amount || 0; if (acc > c.paid + 0.5) { nextPay = { label: m.label, amount: Math.min(+m.amount || 0, acc - c.paid) }; break; } }
  return { x, d, c, toSign, pend, nextPay, next: d.steps.find(s => !s.done) };
}
function switcher() {
  if (!sib || sib.length < 2) return '';
  return `<nav class="psw" aria-label="${t('hubAll')}"><div class="wrap"><button class="psw-all" data-hub>‹ ${t('hubAll')}</button>${sib.map(x => `<button data-goto="${esc(x.tok)}" class="${x.tok === curTok ? 'on' : ''}"${x.tok === curTok ? ' aria-current="page"' : ''}>${esc(x.d.project.title)}</button>`).join('')}</div></nav>`;
}
function hubPage() {
  const L = sib.map(sibCalc), sum = k => L.reduce((a, y) => a + (y.c[k] || 0), 0), p0 = sib[0].d.project;
  const addr = [...new Set(sib.map(x => x.d.project.address).filter(Boolean))];
  const todo = L.flatMap(y => [...(y.toSign ? [{ y, txt: t('hubSign'), tab: 'docs' }] : []), ...(y.pend ? [{ y, txt: t('co_pending'), tab: 'changes' }] : [])]);
  const tot = sum('tot'), paid = sum('paid'), pct = tot ? Math.round(paid / tot * 100) : 0;
  return shell(`<section class="hero hub-hero"><div class="wrap"><div><div class="who">${t('hubHello').replace('{n}', esc(lastName(p0.client_name)))}</div><h1>${t('hubT')}</h1>
  <div class="meta">${addr.map(a => `<span>${esc(a)}</span>`).join('')}<span>${t('hubCount').replace('{n}', sib.length)}</span></div></div></div></section>
  <main tabindex="-1"><div class="wrap">
  <div class="hubsum card"><div class="hs-top"><div><small>${t('hubTotal')}</small><b>${money(tot)}</b></div><div><small>${t('paidSoFar')}</small><b class="pos">${money(paid)}</b></div><div><small>${t('remaining')}</small><b>${money(tot - paid)}</b></div></div>
  <div class="bar" role="img" aria-label="${pct}% ${t('paidSoFar').toLowerCase()}"><i style="width:${pct}%"></i></div></div>
  ${todo.length ? `<div class="card hubtodo"><h2>${t('hubNeeds')}</h2>${todo.map(z => `<button class="todo-row" data-goto="${esc(z.y.x.tok)}" data-gotab="${z.tab}"><span><b>${esc(z.txt)}</b><small>${esc(z.y.d.project.title)}</small></span><span aria-hidden="true">›</span></button>`).join('')}</div>` : ''}
  <h2 class="hub-h">${t('hubProjects')}</h2>
  <div class="hubgrid">${L.map(y => `<button class="pjcard" data-goto="${esc(y.x.tok)}">
    <span class="pj-top"><span class="chip">${t('st_' + y.d.project.status)}</span>${y.toSign || y.pend ? `<span class="pj-dot">${t('hubAction')}</span>` : ''}</span>
    <h3>${esc(y.d.project.title)}</h3>
    <span class="pj-amt">${money(y.c.tot)}</span>
    <span class="bar"><i style="width:${y.c.pct}%"></i></span><small class="sub">${y.c.pct}% ${t('done')} · ${y.c.sd} / ${y.d.steps.length} ${t('steps').toLowerCase()}</small>
    <span class="pj-rows">${y.nextPay ? `<span><small>${t('hubNextPay')}</small><b>${money(y.nextPay.amount)}</b><em>${esc(y.nextPay.label)}</em></span>` : `<span><small>${t('hubNextPay')}</small><b class="pos">${t('hubPaidAll')}</b></span>`}${y.next ? `<span><small>${t('next')}</small><b class="pj-step">${esc(y.next.title)}</b></span>` : ''}</span>
    <span class="pj-docs">${(() => { const P = S.docPath({ ...y.d, budget: undefined }), n = P.filter(z => z.state === 'done').length, nx = P.find(z => z.state !== 'done'); return `${t('pDocs')}: <b>${n} / ${P.length}</b>${nx ? ' · ' + esc(t(nx.key)) : ''}`; })()}</span>
    <span class="pj-go">${t('hubOpen')} ›</span></button>`).join('')}</div>
  ${contactCard(true)}
  </div></main><footer><div>© ${esc(contact.company || 'Grupo Sonec')}</div><button data-reload>${t('refresh')}</button></footer>`);
}
function overview(c) {
  const nx = b.steps.find(s => !s.done), u = b.updates[0], pend = b.change_orders.filter(x => x.status === 'pending');
  const rv = b.project.status === 'done' && /^https:\/\//i.test(contact.review_url || '') ? `<div class="card review"><span class="stars" aria-hidden="true">★★★★★</span><h2>${t('revClientT')}</h2><p class="sub">${t('revClientS')}</p><div class="acts"><a class="primary" href="${esc(contact.review_url)}" target="_blank" rel="noopener">${t('revClientBtn')}</a></div></div>` : '';
  const inCard = visits >= 2 && S.installCardOk && S.installCardOk('client') ? `<div class="card incard"><img src="icon-180.png" alt="" width="44" height="44"><div><b>${t('inCardT')}</b><button class="linkbtn" data-inshow>${t('inHow')} ›</button></div><button class="x" data-inhide aria-label="${t('close')}">×</button></div>` : '';
  NEED = S.todo(b, 'client', { payOn: !!(b.pay && b.pay.on) }).filter(x => !(x.k === 'pay' && (procFor(x.go.id) || msDue(x.go.id) < 1)));
  if (!NEED.some(x => !x.ok && !x.info) && !NEED.some(x => x.ok)) NEED.unshift({ k: 'done', ok: 1, txt: t('ncDone'), sub: t('ncDoneSub').replace('{p}', c.pct) });
  const ICN = { sign: '<path d="M4 20h4L19 9l-4-4L4 16z"/>', co: '<path d="M12 5v14M5 12h14"/>', pay: '<rect x="3" y="6" width="18" height="12" rx="2"/><circle cx="12" cy="12" r="2.5"/>', payinfo: '<rect x="3" y="6" width="18" height="12" rx="2"/><circle cx="12" cy="12" r="2.5"/>', done: '<path d="m6 12 4 4 8-9"/>' };
  const acts = NEED.filter(x => !x.ok), okx = NEED.find(x => x.ok);
  const needCard = `<section class="card need${okx && !acts.some(x => !x.info) ? ' ok' : ''}">${okx ? `<div class="nd-ok"><span class="nx-ico k-done" aria-hidden="true"><svg viewBox="0 0 24 24">${ICN.done}</svg></span><div><b>${esc(okx.txt)}</b><small>${esc(okx.sub)}</small></div></div>` : `<h2>${t('ncT')}</h2>`}
    ${acts.map(x => `<div class="nd-row${x.info ? ' info' : ''}"><span class="nx-ico k-${x.k === 'payinfo' ? 'pay' : x.k}" aria-hidden="true"><svg viewBox="0 0 24 24">${ICN[x.k]}</svg></span><div class="nd-t"><b>${esc(x.txt)}</b><small>${esc(x.sub)}</small></div>${x.btn ? `<button class="primary" data-ncgo="${NEED.indexOf(x)}">${esc(x.btn)}</button>` : ''}</div>`).join('')}</section>`;
  const prev = SEEN[b.project.id], since = prev ? prev.at : Date.now(), ts = S.cn.ts;
  const fresh = S.cn.feed(b, contact).filter(e => e.at > since), F = S.cn.feed(b, contact);
  const newsBar = fresh.length ? `<button class="card newsbar" data-story>${S.cn.ico('photos')}<span><b>${fresh.length === 1 ? t('cnNews1') : t('cnNews').replace('{n}', fresh.length)}</b></span><span class="nb-go">${t('cnSee')} ›</span></button>` : '';
  const prog = `<div class="card prog"><h2>${t('cnProgT')}</h2><div class="prog-row"><b class="prog-pct">${c.pct}%</b><div class="prog-main"><div class="bar"><i style="width:${c.pct}%"></i></div><small class="sub">${t('cnStepsDone').replace('{a}', c.sd).replace('{b}', b.steps.length)}</small></div></div>
    ${nx ? `<p class="prog-now"><small>${t('cnStepNow')}</small><b>${esc(nx.title)}</b></p>` : b.steps.length ? `<p class="prog-now"><b>${t('cnDoneAll')}</b></p>` : ''}<div class="acts"><button class="btn2" data-tab="updates">${t('cnHistory')}</button></div></div>`;
  const allPh = b.updates.flatMap(x => (x.photos || []).map(p => ({ p, at: ts(x.created_at) })));
  const phCard = `<div class="card phc"><div class="hd2"><h2>${t('cnPhotosCard')}</h2>${allPh.length > 6 ? `<button class="linkbtn" data-tab="updates">${t('cnSeeAll').replace('{n}', allPh.length)}</button>` : ''}</div>
    ${allPh.length ? `<div class="phgrid">${allPh.slice(0, 6).map(x => { const u = API.photoUrl(x.p); return `<button class="ph" data-photo="${esc(u)}" aria-label="${t('open')}"><img src="${esc(u)}" alt="" loading="lazy">${x.at > since ? `<span class="newpill">${t('cnNew')}</span>` : ''}</button>`; }).join('')}</div>` : `<p class="sub">${t('cnNoPhotos')}</p>`}</div>`;
  let acc = 0, nextPay = null; for (const m of (b.milestones || []).slice().sort((x, y) => x.sort - y.sort)) { acc += +m.amount || 0; if (acc > c.paid + 0.5) { nextPay = m; break; } }
  const due = nextPay ? msDue(nextPay.id) : 0, canPay = nextPay && b.pay && b.pay.on && due >= 1 && !procFor(nextPay.id) && !acts.some(x => x.k === 'pay');
  const pc = c.tot ? Math.min(100, Math.round(c.paid / c.tot * 100)) : 0;
  const payCard = c.tot ? `<div class="card payc"><h2>${t('cnPayCard')}</h2><p class="payc-l">${t('cnPaidOf').replace('{a}', `<b class="pos">${money(c.paid)}</b>`).replace('{b}', `<b>${money(c.tot)}</b>`)}</p><div class="bar"><i style="width:${pc}%;background:var(--ok)"></i></div>
    ${nextPay && due >= 1 ? `<div class="payc-next"><span><small>${t('cnNextPay')}</small><b>${money(due)}</b><em>${esc(nextPay.label)}</em></span>${canPay ? `<button class="primary" data-paynow="${nextPay.id}">${t('payBtn').replace('{a}', money(due))}</button>` : ''}</div>` : c.bal < 1 ? `<p class="payc-next"><b class="pos">✓ ${t('cnAllPaid')}</b></p>` : ''}
    <div class="acts"><button class="btn2" data-tab="pays">${t('cnSeePays')}</button></div></div>` : '';
  const feedCard = `<div class="card feedc"><div class="hd2"><h2>${t('cnFeedT')}</h2>${F.length > 4 ? `<button class="linkbtn" data-tab="updates">${t('cnFeedAll')}</button>` : ''}</div>
    ${F.length ? `<ul class="evl">${F.slice(0, 4).map(e => `<li><button data-evtab="${S.cn.evTab(e)}">${S.cn.ico(e.k)}<span><b>${esc(S.cn.evTitle(e))}</b>${S.cn.evSub(e) ? `<small class="clamp1">${esc(S.cn.evSub(e))}</small>` : ''}</span><span class="ev-when">${e.at > since ? `<span class="newpill">${t('cnNew')}</span>` : ''}<small>${esc(S.cn.ago(e.at))}</small></span></button></li>`).join('')}</ul>` : `<p class="sub">${t('cnNone')}</p>`}</div>`;
  const about = b.project.details ? `<div class="card about"><h2>${t('aboutProject')}</h2>${b.project.details.length > 220 ? `<details class="more"><summary><p class="clamp">${esc(b.project.details)}</p><span class="moreBtn"><span class="m1">${t('seeMore')}</span><span class="m2">${t('seeLess')}</span></span></summary></details>` : `<p style="white-space:pre-wrap;margin:6px 0 0">${esc(b.project.details)}</p>`}</div>` : '';
  return `${acts.length ? needCard : ''}${newsBar}${prog}${phCard}${payCard}${feedCard}${S.cn.pushCard(b)}${inCard}${rv}${about}${contactCard()}`;
}
function contactCard(onHub) { const k = contact; return `<div class="card"><h2>${t('contact')}</h2><div class="contact">${k.name ? `<b>${esc(k.name)}</b>` : ''}${k.phone ? `<a href="tel:+1${esc(k.phone.replace(/\D/g, '').slice(-10))}">${t('call')} · ${esc(k.phone)}</a>` : ''}${k.whatsapp || k.phone ? `<a href="https://wa.me/1${esc((k.whatsapp || k.phone).replace(/\D/g, '').slice(-10))}" target="_blank" rel="noopener">WhatsApp</a>` : ''}${k.email ? `<a href="mailto:${esc(k.email)}">${esc(k.email)}</a>` : ''}${onHub ? '' : `<button class="btn2" data-tab="messages">${t('messages')}</button>`}</div></div>`; }
function estimate(c) {
  const grp = (k, lab, st) => { const rows = b.items.filter(i => (i.kind === 'lab') === (k === 'lab'));
    return `<h3 style="font-size:20px;margin:18px 0 6px">${lab}</h3><div class="scroll"><table class="stack"><thead><tr><th>${t('desc')}</th><th class="n">${t('qty')}</th><th class="n">${t('price')}</th><th class="n">${t('amount')}</th></tr></thead><tbody>${rows.map(i => `<tr><td>${esc(i.description)}</td><td class="n">${esc(i.qty)}</td><td class="n">${money(i.price)}</td><td class="n">${money(c.lt(i))}</td></tr>`).join('') || `<tr><td>${t('none')}</td></tr>`}</tbody></table></div>`; };
  return `<div class="kpis"><div class="kpi"><small>${t('materials')}</small><b>${money(c.subM)}</b></div><div class="kpi"><small>${t('labor')}</small><b>${money(c.subL)}</b></div><div class="kpi"><small>${t('total')}</small><b>${money(c.tot)}</b></div></div>
  <div class="card"><div class="secthead" style="margin:0"><h2 style="margin-inline-end:auto">${t('estimate')}</h2><button class="btn2" data-doc="estimate">${t('dlEstimate')}</button></div><p class="sub">${t('estSub')}</p>${grp('mat', t('materials'))}${grp('lab', t('labor'))}
  ${c.coOk.length ? `<h3 style="font-size:20px;margin:18px 0 6px">${t('changes')}</h3><table><tbody>${c.coOk.map(x => `<tr><td>${esc(x.title)} (${x.kind === 'lab' ? t('labor') : t('materials')})</td><td class="n">${money(x.amount)}</td></tr>`).join('')}</tbody></table>` : ''}
  <table style="margin-top:14px"><tfoot><tr><td>${t('materials')}</td><td class="n">${money(c.subM)}</td></tr><tr><td>${t('labor')}</td><td class="n">${money(c.subL)}</td></tr><tr><td>${t('taxMat')} (${esc(b.project.tax_rate)}%)</td><td class="n">${money(c.tax)}</td></tr><tr class="tot"><td>${t('total')}</td><td class="n">${money(c.tot)}</td></tr></tfoot></table></div>`;
}
function msDue(id) {
  const L = (b.milestones || []).slice().sort((x, y) => x.sort - y.sort), i = L.findIndex(m => m.id === id); if (i < 0) return 0;
  const paid = b.payments.reduce((a, x) => a + (+x.amount || 0), 0) + ((b.pay && b.pay.processing) || []).reduce((a, x) => a + (+x.amount || 0), 0);
  const through = L.slice(0, i + 1).reduce((a, m) => a + (+m.amount || 0), 0);
  return Math.round(Math.min(+L[i].amount || 0, Math.max(0, through - paid)) * 100) / 100;
}
const procFor = id => ((b.pay && b.pay.processing) || []).find(x => x.milestone_id === id);
function pays(c) {
  const pc = c.tot ? Math.min(100, c.paid / c.tot * 100) : 0;
  return `<div class="card"><h2>${t('pays')}</h2><p class="sub">${t('paySub')}</p>
  <div class="kpis" style="margin:0"><div class="kpi pos"><small>${t('paidSoFar')}</small><b>${money(c.paid)}</b></div><div class="kpi"><small>${t('remaining')}</small><b>${money(c.bal)}</b></div><div class="kpi"><small>${t('total')}</small><b>${money(c.tot)}</b></div></div>
  <div class="bar" style="height:16px;margin-top:16px"><i style="width:${pc}%;background:var(--ok)"></i></div><p class="sub">${Math.round(pc)}% ${t('paidPct')}</p></div>
  ${c.ms.length ? `<div class="card"><h2>${t('schedule')}</h2>${b.pay && b.pay.on ? `<p class="sub">${t('payOnline')}</p>` : ''}${c.ms.map(m => { const due = msDue(m.id), proc = procFor(m.id); return `<div class="ms"><span class="dot ${m.st === 'paid' ? 'y' : ''}">✓</span><div><b>${esc(m.label)}</b><small>${m.st === 'partial' ? money(m.covered) + ' ' + t('coveredOf') + ' ' + money(m.amount) : ''}</small><span class="pill ${proc ? 'next' : m.st}" style="margin-top:4px">${proc ? t('payProc') : t('ms_' + m.st)}</span>${proc ? `<small class="sub" style="display:block">${t('payProcS')}</small>` : ''}</div><span class="n">${money(m.amount)}</span>${b.pay && b.pay.on && due >= 1 && !proc ? (payFor === m.id ? `<div class="paychoose"><p class="sub">${t('payHow').replace('{a}', money(due))}</p><button class="primary" data-paywith="ach" data-ms="${m.id}"${paying ? ' disabled aria-busy="true"' : ''}>${paying ? t('payGoing') : t('payAch')}</button><button class="btn2" data-paywith="card" data-ms="${m.id}"${paying ? ' disabled' : ''}>${t('payCard')}</button><small class="sub">${t('payNote')}</small><button class="linkbtn" data-paycancel>${t('cancel')}</button></div>` : `<div class="payrow"><button class="primary${m.st === 'next' ? ' glow' : ''}" data-payms="${m.id}">${t('payBtn').replace('{a}', money(due))}</button></div>`) : ''}</div>`; }).join('')}</div>` : ''}
  <div class="card"><h2>${t('history')}</h2>${b.payments.length ? `<table><thead><tr><th>${t('date')}</th><th>${t('note')}</th><th class="n">${t('amt')}</th></tr></thead><tbody>${b.payments.map(x => `<tr><td style="white-space:nowrap">${fdate(x.paid_on)}</td><td>${esc(x.note)}${x.receipt_file ? ` <a class="rcptlink" href="${esc(API.docUrl(x.receipt_file))}" target="_blank" rel="noopener">${t('rcptView')}</a>` : ''}</td><td class="n">${money(x.amount)}</td></tr>`).join('')}</tbody><tfoot><tr class="tot"><td colspan="2">${t('paidSoFar')}</td><td class="n">${money(c.paid)}</td></tr><tr><td colspan="2"><b>${t('remaining')}</b></td><td class="n"><b>${money(c.bal)}</b></td></tr></tfoot></table>` : `<p class="sub">${t('none')}</p>`}</div>`;
}

function signForm(kind, id, isDoc) {
  if (signFor !== kind + ':' + id) return '';
  return `<form class="signf" id="signf" data-kind="${kind}" data-id="${id}"><p class="sub" style="margin:0">${t('signHint')}${isDoc ? ' ' + t('readFirst') : ''}</p>
  <label>${t('signName')}<input id="sg-name" autocomplete="name" required maxlength="80" value="${esc(myName)}"></label>
  <label>${t('signHere')}<canvas id="sg-pad" aria-label="${t('signHere')}"></canvas></label>
  <div class="acts" style="margin:0"><button class="btn2" type="button" data-sigclear>${t('signClear')}</button></div>
  <label class="consent"><input type="checkbox" id="sg-ok"> <span>${t('signConsent')}</span></label>
  <div class="acts" style="margin:0"><button class="primary" type="submit">${kind === 'co' ? t('signApprove') : t('signBtn')}</button><button class="btn2" type="button" data-signcancel>${t('cancel')}</button></div></form>`;
}
const signedLine = x => x.signature ? `<small class="sub" style="display:block;margin-top:6px">${t('signedAt')} · ${esc(x.signed_by || x.decided_by || '')} · ${fdate(x.signed_at || x.decided_at)}</small><img class="sigimg" src="${x.signature}" alt="${t('signedAt')}">` : '';
function changes() {
  return `<div class="card"><h2>${t('changes')}</h2><p class="sub">${t('changesSub')}</p>${b.change_orders.map(x => `<div class="co"><div class="top2"><b>${esc(x.title)}</b><b class="amt">${money(x.amount)}</b></div>
  <small class="sub">${x.kind === 'lab' ? t('labor') : t('materials')} · ${fdate(x.created_at)}</small>${x.details ? `<p style="margin:6px 0 0">${esc(x.details)}</p>` : ''}
  <div class="acts">${x.status === 'pending' ? (signFor === 'co:' + x.id ? '' : `<input data-namefor="${x.id}" value="${esc(myName)}" placeholder="${t('yourName')}" aria-label="${t('yourName')}"><button class="primary" data-signco="${x.id}">${t('approve')}</button><button class="no" data-decide="${x.id}" data-ok="0">${t('decline')}</button>`) : `<span class="pill ${x.status}">${t('co_' + x.status)}</span>${x.decided_by ? `<small class="sub" style="margin:0">${t('by')} ${esc(x.decided_by)} · ${fdate(x.decided_at)}</small>` : ''}`}</div>${signForm('co', x.id, false)}${x.status === 'approved' && x.signature ? `<img class="sigimg" src="${x.signature}" alt="${t('signedAt')}">` : ''}</div>`).join('') || `<p class="sub">${t('none')}</p>`}</div>`;
}
function materials(c) {
  // The client sees only how far purchasing has gone; the list and its details stay in Victor's admin
  const n = b.materials.length, pct = n ? Math.round(c.mb / n * 100) : 0;
  return `<div class="card"><h2>${t('materials')}</h2><p class="sub">${t('matSubG')}</p>${n ? `<div class="matg"><b>${pct}%</b><span>${t('matBought').replace('{a}', c.mb).replace('{b}', n)}</span></div><div class="bar"><i style="width:${pct}%"></i></div>` : `<p class="sub">${t('none')}</p>`}</div>`;
}
function steps() {
  const d = b.steps.filter(s => s.done), n = b.steps.filter(s => !s.done);
  const li = (s, i) => `<li><span class="dot ${s.done ? 'y' : ''}">${s.done ? '✓' : i}</span><b>${esc(s.title)}</b><small>${fdate(s.due_date)}</small></li>`;
  return `<div class="cols"><div class="card"><h2>${t('taken')}</h2><p class="sub">${d.length}</p><ol class="tl">${d.map(li).join('') || `<p class="sub">${t('none')}</p>`}</ol></div>
  <div class="card"><h2>${t('next')}</h2><p class="sub">${n.length}</p><ol class="tl todo">${n.map((s, i) => li(s, i + 1)).join('') || `<p class="sub">${t('none')}</p>`}</ol></div></div>`;
}
function docs() { return S.docPathHtml(b, { client: true, act: x => x.doc && x.doc.snapshot && x.doc.snapshot.ds ? S.dsTrack(x.doc, { client: true }) + (x.state === 'done' && x.doc.file ? `<a class="btn2 dp-btn" href="${esc(API.docUrl(x.doc.file))}" target="_blank" rel="noopener">${t('dlSigned')}</a>` : '') : x.state === 'wait' && x.doc && x.doc.snapshot && x.doc.snapshot.via === 'docusign' ? `<p class="dp-ds">${t('pDocuSign')}</p>` : x.state === 'wait' && x.doc && !x.doc.file && x.doc.snapshot && x.doc.snapshot.items && signFor !== 'doc:' + x.doc.id ? `<button class="primary dp-btn" data-signdoc="${x.doc.id}">${t('signT')}</button>` : x.state === 'done' && x.doc && x.doc.file ? `<a class="btn2 dp-btn" href="${esc(API.docUrl(x.doc.file))}" target="_blank" rel="noopener">${t('dlSigned')}</a>` : '' }) + (b.documents.length ? `<div class="card"><h2>${t('docs')}</h2><p class="sub">${t('docsClient')}</p>${b.documents.map(x => `<div class="co"><div class="top2"><b>${t('doc_' + x.kind)}${x.file ? ' ✓' : ''}</b><b class="amt">${money(x.total)}</b></div><small class="sub">${fdate(x.created_at)} · ${t('ds_' + x.status)}${x.signed_by ? ' · ' + esc(x.signed_by) : ''}</small><div class="acts">${x.file ? `<a class="primary" style="text-decoration:none;display:inline-flex;align-items:center" href="${esc(API.docUrl(x.file))}" target="_blank" rel="noopener">${t('dlSigned')}</a>` : ''}${x.snapshot && x.snapshot.items ? `<button class="btn2" data-dl="${x.id}">${x.file ? t('dlOriginal') : t('download')}</button>` : ''}${x.status === 'sent' && !x.file && x.snapshot && x.snapshot.items && x.snapshot.via !== 'docusign' && signFor !== 'doc:' + x.id ? `<button class="primary" data-signdoc="${x.id}">${t('signT')}</button>` : ''}</div>${signForm('doc', x.id, true)}${signedLine(x)}</div>`).join('')}</div>` : ''); }
function updates(c) { return S.cn.history(b, c, contact, SEEN[b.project.id]); }
function messages() {
  const who = contact.name || 'Sonec';
  return `<div class="card"><h2>${t('messages')}</h2><p class="sub">${t('msgSub')}</p><div class="chat" id="chat">${b.comments.map(m => `<div class="bub ${m.author === 'client' ? 'me' : ''}"><small>${esc(m.author === 'client' ? (m.name || t('you')) : (m.name || who))} · ${fdate(m.created_at)}</small><p>${esc(m.body)}</p></div>`).join('')}</div>
  <form class="sendrow" id="msgf"><input id="mn" value="${esc(myName)}" placeholder="${t('yourName')}" aria-label="${t('yourName')}" style="flex:1 1 100%"><textarea id="mb" rows="2" placeholder="${t('writeMsg')}" aria-label="${t('writeMsg')}"></textarea><button class="primary" type="submit"${sending ? ' disabled' : ''}>${t('send')}</button></form></div>`;
}

function render() {
  document.title = 'Sonec · ' + (hub && sib ? t('hubT') : b ? b.project.title : (S.L === 'es' ? 'Mi Proyecto' : 'My Project'));
  const y = scrollY;
  app.innerHTML = state === 'ok' ? (hub && sib && sib.length > 1 ? hubPage() : page()) : state === 'nolink' ? message(t('noLink')) : state === 'missing' ? message(t('notFound')) : state === 'error' ? message(t('error'), true) : shell(S.skeleton(3));
  scrollTo(0, y); const cv = $('#sg-pad'); pad = cv ? S.sigPad(cv) : null; const ch = $('#chat'); if (ch) ch.scrollTop = ch.scrollHeight;
}
async function load() {
  if (!tok) { state = 'nolink'; return render(); }
  if (!API.ready) { state = 'error'; return render(); }
  try {
    const [d, sb] = await Promise.all([API.clientProject(curTok), sib ? Promise.resolve(null) : API.clientSiblings(tok).catch(() => null)]);
    if (sb) { sib = sb; if (sib.length > 1 && !hashTok()) hub = true; }
    if (!d) { if (curTok !== tok) { curTok = tok; history.replaceState(null, '', location.pathname + location.search); return load(); } state = 'missing'; return render(); }
    if (sib && sib.length > 1) { const i = sib.findIndex(x => x.tok === curTok); if (i >= 0) sib[i] = { tok: curTok, d }; }
    contact = d.contact || {}; b = { project: d.project, items: d.items, materials: d.materials, steps: d.steps, updates: d.updates, payments: d.payments, milestones: d.milestones, change_orders: d.change_orders, comments: d.comments, documents: d.documents || [], pay: d.pay || { on: false, processing: [] } };
    state = 'ok';
    const pid = b.project.id;
    if (!(pid in SEEN)) { SEEN[pid] = S.cn.lastSeen(b); S.cn.markSeen(b, S.calc(b).pct); }
  } catch (e) { console.error(e); if (API.logError) API.logError(e.message || e, e.stack || ''); if (state !== 'ok') state = 'error'; }
  render();
  if (state === 'ok' && !(hub && sib && sib.length > 1) && tab === 'overview' && !STORIED[b.project.id]) {
    STORIED[b.project.id] = 1;
    const L = S.cn.slides(b, S.calc(b), SEEN[b.project.id], contact, NEED);
    if (L.length) { const when = () => document.getElementById('splash') ? setTimeout(when, 300) : setTimeout(() => { if (!hub && tab === 'overview' && !document.getElementById('splash')) S.cn.story(L, storyAct); }, 500); setTimeout(when, 300); }
  }
}
function storyAct(a) {
  if (!a || a.close) return;
  if (a.need && a.need.go) { tab = a.need.go.tab; if (a.need.go.act === 'pay') payFor = a.need.go.id; }
  else if (a.tab) tab = a.tab;
  render(); $('.tabs')?.scrollIntoView({ block: 'start' });
}

app.addEventListener('click', async e => {
  const x = e.target.closest('button'); if (!x || (x.type === 'submit' && x.form)) return; const d = x.dataset;
  if (d.lang) { S.setLang(d.lang); render(); }
  else if (d.payms) { payFor = d.payms; render(); }
  else if ('story' in d) { S.cn.story(S.cn.slides(b, S.calc(b), SEEN[b.project.id], contact, NEED), storyAct); }
  else if (d.paynow) { S.vt(() => { tab = 'pays'; payFor = d.paynow; render(); }); $('.tabs')?.scrollIntoView({ block: 'start' }); }
  else if (d.evtab) { S.vt(() => { tab = d.evtab; render(); }); $('.tabs')?.scrollIntoView({ block: 'start' }); }
  else if (d.push === 'ios') S.installSheet('client', true);
  else if (d.push) {
    x.disabled = true;
    try { if (d.push === 'on') { await S.cn.pushOn(curTok, b); S.toast(t('pushOk')); } else await S.cn.pushOff(curTok, b); }
    catch (er) { console.error(er); S.toast(t('pushNo')); }
    render();
  }
  else if ('paycancel' in d) { payFor = null; render(); }
  else if (d.paywith) {
    if (paying) return; paying = true; render();
    try { const r = await API.payCreate(curTok, d.ms, d.paywith, S.L); if (r && r.url) { location.href = r.url; return; } throw new Error('no_url'); }
    catch (er) { paying = false; render(); const m = String(er.message || ''); S.toast(m === 'processing' ? t('payProc') : m === 'nothing_due' ? t('payNothing') : m === 'too_many' ? t('tooMany') : m === 'payments_off' || m === 'stripe_not_configured' ? t('payOff') : t('error')); }
  }
  else if (d.dsresend) { x.disabled = true; try { await API.clientComment(curTok, (b.project.client_name || '').replace(/\s*\(.*\)\s*$/, ''), t('dsResendMsg')); S.toast(t('dsResendOk')); await load(); } catch (er) { x.disabled = false; S.toast(t('error') || 'Error'); } }
  else if (d.goto) { const to = d.goto, gt = d.gotab || 'overview', was = curTok; curTok = to; S.vt(() => { hub = false; tab = gt; if (to !== was || !b || b.project.id !== (sib.find(z => z.tok === to) || {}).d?.project.id) { const y = sib.find(z => z.tok === to); if (y) { const v = y.d; b = { project: v.project, items: v.items, materials: v.materials, steps: v.steps, updates: v.updates, payments: v.payments, milestones: v.milestones, change_orders: v.change_orders, comments: v.comments, documents: v.documents || [], pay: v.pay || { on: false, processing: [] } }; } } history.pushState(null, '', '#' + encodeURIComponent(to)); render(); scrollTo(0, 0); }); load(); }
  else if ('hub' in d) { S.vt(() => { hub = true; history.pushState(null, '', location.pathname + location.search); render(); scrollTo(0, 0); }); }
  else if (d.ncgo) { const x = NEED[+d.ncgo]; if (x && x.go) { S.vt(() => { tab = x.go.tab; if (x.go.act === 'pay') payFor = x.go.id; render(); }); $('.tabs')?.scrollIntoView({ block: 'start' }); } }
  else if ('inshow' in d) S.installSheet('client', true);
  else if ('inhide' in d) { S.installCardHide('client'); render(); }
  else if (d.cg) { const k = cgLast[d.cg] || CGROUPS[d.cg][0]; S.vt(() => { tab = k; render(); }); $('.tabs')?.scrollIntoView({ block: 'start' }); }
  else if (d.tab) { S.vt(() => { tab = d.tab; render(); }); $('.tabs')?.scrollIntoView({ block: 'start' }); }
  else if ('reload' in d) { state = b ? 'ok' : 'loading'; render(); load(); }
  else if ('print' in d) S.printEstimate(b, contact);
  else if (d.doc === 'estimate') { try { await S.docs.download('estimate', S.docs.snapshot(b, contact, S.L)); } catch (er) { console.error(er); if (API.logError) API.logError(er.message || er, er.stack || ''); S.toast(t('error')); } }
  else if (d.dl) { const x = b.documents.find(y => y.id === d.dl); try { await S.docs.download(x.kind, S.docs.withSig(x)); } catch (er) { console.error(er); if (API.logError) API.logError(er.message || er, er.stack || ''); S.toast(t('error')); } }
  else if (d.photo) S.lightbox(d.photo);
  else if (d.signdoc) { signFor = 'doc:' + d.signdoc; render(); $('#signf')?.scrollIntoView({ block: 'center' }); }
  else if (d.signco) { const inp = document.querySelector(`[data-namefor="${d.signco}"]`); if (inp && inp.value.trim()) keepName(inp.value.trim()); signFor = 'co:' + d.signco; render(); $('#signf')?.scrollIntoView({ block: 'center' }); }
  else if ('signcancel' in d) { signFor = null; render(); }
  else if ('sigclear' in d) { pad && pad.clear(); }
  else if (d.decide) {
    const inp = document.querySelector(`[data-namefor="${d.decide}"]`), who = inp.value.trim();
    if (!who) { S.toast(t('nameNeeded')); return inp.focus(); }
    keepName(who); x.disabled = true;
    try { await API.clientDecide(curTok, d.decide, d.ok === '1', who); await load(); S.toast(d.ok === '1' ? t('co_approved') : t('co_declined')); }
    catch (er) { console.error(er); if (API.logError) API.logError(er.message || er, er.stack || ''); x.disabled = false; S.toast(t('error')); }
  }
});
app.addEventListener('submit', async e => {
  e.preventDefault();
  if (e.target.id === 'signf') {
    const f = e.target, who = $('#sg-name').value.trim(), btn = f.querySelector('[type=submit]');
    if (!who) { S.toast(t('nameNeeded')); return $('#sg-name').focus(); }
    if (!pad || pad.empty()) { S.toast(t('signNeed')); return; }
    if (!$('#sg-ok').checked) { S.toast(t('consentNeed')); return $('#sg-ok').focus(); }
    if (btn.disabled) return; btn.disabled = true; keepName(who);
    try {
      const sig = pad.data();
      if (f.dataset.kind === 'doc') await API.clientSign(curTok, f.dataset.id, who, sig); else await API.clientDecideSigned(curTok, f.dataset.id, true, who, sig);
      signFor = null; await load(); S.toast(f.dataset.kind === 'doc' ? t('signedOk') : t('co_approved'));
    } catch (er) { console.error(er); if (API.logError) API.logError(er.message || er, er.stack || ''); btn.disabled = false; S.toast(t('error')); }
    return;
  }
  if (e.target.id !== 'msgf') return;
  const who = $('#mn').value.trim(), msg = $('#mb').value.trim();
  if (!who) { S.toast(t('nameNeeded')); return $('#mn').focus(); }
  if (!msg) return $('#mb').focus();
  if (sending) return; keepName(who); sending = true; render();
  let failed = false;
  try { await API.clientComment(curTok, who, msg); await load(); } catch (er) { console.error(er); if (API.logError) API.logError(er.message || er, er.stack || ''); failed = true; S.toast(/too many/i.test(er.message || '') ? t('tooMany') : t('error')); }
  sending = false; render(); if (failed && $('#mb')) $('#mb').value = msg;
});
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible' && state === 'ok' && !signFor && !document.activeElement?.matches('input,textarea')) load(); });

addEventListener('popstate', () => { const h = hashTok(); if (!sib || sib.length < 2) return; if (!h) { hub = true; render(); } else if (h !== curTok || hub) { hub = false; curTok = h; render(); load(); } });
(() => { const q = new URLSearchParams(location.search), pv = q.get('paid'); if (pv === null) return; q.delete('paid'); history.replaceState(null, '', location.pathname + '?' + q.toString() + location.hash); tab = 'pays'; setTimeout(() => S.toast(pv === '1' ? t('payThanks') : t('payCanceled')), 1200); })();
render(); load(); if (tok) S.splash();
}
