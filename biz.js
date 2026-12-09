/* Sonec · Mi negocio: cobrado contra gastado, ganancia por tipo de trabajo, próximos cobros, pendientes
   y exportación de gastos para impuestos (CSV, ZIP de recibos, PDF). Solo lo ve el dueño en admin.html. */
(function () {
  const S = window.SONEC, t = k => S.t(k), esc = S.esc;
  const m0 = n => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(Math.round(+n || 0));
  const m2 = n => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(+n || 0);
  const ym = d => String(d || '').slice(0, 7);
  const loc = () => (S.L === 'en' ? 'en-US' : 'es-MX');
  const monthName = k => new Date(k + '-15T12:00').toLocaleDateString(loc(), { month: 'short', year: '2-digit' });
  const BIZ = { per: 'year', tax: new Date().toISOString().slice(0, 4) };

  function range(per) {
    const now = new Date(), y = now.getFullYear(), m = now.getMonth();
    const iso = d => d.toISOString().slice(0, 10);
    if (per === 'month') return [iso(new Date(y, m, 1)), '9999'];
    if (per === 'last') return [iso(new Date(y, m - 1, 1)), iso(new Date(y, m, 0))];
    if (per === 'year') return [y + '-01-01', '9999'];
    return ['0000', '9999'];
  }
  const inR = (d, r) => d && d >= r[0] && d <= r[1];

  // Test projects are for practice: they never count in Mi negocio or taxes
  const realOnly = B => B.filter(b => !b.project.is_test);
  function view(B, leads, h) {
    B = realOnly(B);
    const r = range(BIZ.per);
    const pays = B.flatMap(b => b.payments.map(x => ({ ...x, b })));
    const exps = B.flatMap(b => (b.expenses || []).map(x => ({ ...x, b })));
    const sum = (xs, f) => xs.reduce((a, x) => a + (+f(x) || 0), 0);
    const col = sum(pays.filter(x => inR(x.paid_on, r)), x => x.amount), spent = sum(exps.filter(x => inR(x.spent_on, r)), x => x.amount);
    const cs = B.map(b => ({ b, c: S.calc(b), st: h.stOf(b.project) }));
    const active = cs.filter(x => x.st !== 'done');
    const toCol = sum(cs.filter(x => x.c.bal > 0.5), x => x.c.bal);
    const expProfit = sum(active, x => x.c.profit);

    // últimos 6 meses
    const months = []; const d0 = new Date(); for (let i = 5; i >= 0; i--) { const d = new Date(d0.getFullYear(), d0.getMonth() - i, 1); months.push(d.toISOString().slice(0, 7)); }
    const mc = months.map(k => ({ k, c: sum(pays.filter(x => ym(x.paid_on) === k), x => x.amount), s: sum(exps.filter(x => ym(x.spent_on) === k), x => x.amount) }));
    const top = Math.max(1, ...mc.map(x => Math.max(x.c, x.s)));
    const chart = `<div class="bchart" role="img" aria-label="${t('bizChart')}">${mc.map(x => `<div class="bm"><div class="bars"><i class="bc" style="height:${Math.round(x.c / top * 100)}%" title="${t('collected')} ${m0(x.c)}"></i><i class="bs" style="height:${Math.round(x.s / top * 100)}%" title="${t('spent')} ${m0(x.s)}"></i></div><small>${monthName(x.k)}</small><b class="${x.c - x.s < 0 ? 'neg' : ''}">${m0(x.c - x.s)}</b></div>`).join('')}</div>
      <p class="legend"><span><i class="bc"></i>${t('collected')}</span><span><i class="bs"></i>${t('spent')}</span><span>${t('bizNetUnder')}</span></p>`;

    // por tipo de trabajo
    const bySvc = {};
    cs.forEach(x => { const k = x.b.project.service || 'other'; const o = bySvc[k] || (bySvc[k] = { n: 0, tot: 0, profit: 0, sub: 0 }); o.n++; o.tot += x.c.tot; o.sub += x.c.sub; o.profit += x.c.profit; });
    const svcRows = Object.entries(bySvc).sort((a, b) => b[1].profit - a[1].profit).map(([k, o]) => { const mg = o.sub ? Math.round(o.profit / o.sub * 100) : 0; return `<div class="svc"><div><b>${esc(t('svc_' + k) === 'svc_' + k ? k : t('svc_' + k))}</b><small class="sub">${o.n} ${o.n === 1 ? t('bizJob') : t('bizJobs')} · ${t('contracts')} ${m0(o.tot)}</small></div><div class="r"><b class="${o.profit < 0 ? 'neg' : 'pos'}">${m0(o.profit)}</b><small class="sub">${mg}% ${t('bizMargin')}</small></div><div class="mbar"><i style="width:${Math.max(0, Math.min(100, mg))}%"></i></div></div>`; }).join('');

    // próximos cobros
    const next = active.map(x => { const n = (x.c.ms || []).find(m => m.st === 'next'); if (!n) return x.c.bal > 0.5 ? { x, label: t('bizBalance'), amt: x.c.bal } : null; const cum = x.c.ms.slice(0, x.c.ms.indexOf(n) + 1).reduce((a, m) => a + (+m.amount || 0), 0); return { x, label: n.label, amt: Math.max(0, cum - x.c.paid) }; }).filter(n => n && n.amt > 0.5).sort((a, b) => b.amt - a.amt);
    const nextRows = next.map(n => `<button class="att" data-open="${n.x.b.project.id}"><span><b>${esc(n.x.b.project.title || n.x.b.project.client_name)}</b><small class="sub">${esc(n.label || '')}</small></span><b>${m0(n.amt)}</b></button>`).join('');

    // pendientes
    const now = Date.now(), att = [];
    cs.forEach(({ b, c, st }) => {
      const p = b.project, nm = esc(p.title || p.client_name || t('project'));
      if (c.bud > 0 && c.spent > c.bud) att.push([p.id, 'neg', t('bizOverBud').replace('{n}', nm).replace('{x}', m0(c.spent - c.bud))]);
      if (st !== 'done' && c.spent > c.paid + 1) att.push([p.id, 'neg', t('bizCashNeg').replace('{n}', nm).replace('{x}', m0(c.spent - c.paid))]);
      if (st === 'done' && c.bal > 0.5) att.push([p.id, 'warn', t('bizDoneOwed').replace('{n}', nm).replace('{x}', m0(c.bal))]);
      (b.documents || []).filter(d => d.status === 'sent' && !d.file && now - Date.parse(d.created_at) > 5 * 864e5).forEach(d => att.push([p.id, 'warn', t('bizUnsigned').replace('{n}', nm).replace('{d}', t('doc_' + d.kind))]));
      const pc = (b.change_orders || []).filter(x => x.status === 'pending').length; if (pc) att.push([p.id, 'warn', t('bizCoPend').replace('{n}', nm).replace('{x}', pc)]);
      const u = b.comments.filter(x => x.author === 'client' && !x.seen).length; if (u) att.push([p.id, 'info', t('bizUnread').replace('{n}', nm).replace('{x}', u)]);
      const nr = (b.expenses || []).filter(e => !e.receipt && +e.amount >= 50).length; if (nr) att.push([p.id, 'info', t('bizNoRcpt').replace('{n}', nm).replace('{x}', nr)]);
    });
    const stale = (leads || []).filter(l => (l.status === 'new' || l.status === 'contacted') && h.isStale(l)).length;
    if (stale) att.unshift(['', 'warn', t('bizStale').replace('{x}', stale)]);
    const attRows = att.map(([id, cls, txt]) => id ? `<button class="att ${cls}" data-open="${id}"><span>${txt}</span><b aria-hidden="true">›</b></button>` : `<button class="att ${cls}" data-bizhome><span>${txt}</span><b aria-hidden="true">›</b></button>`).join('');

    // impuestos
    const years = [...new Set(exps.map(e => String(e.spent_on || '').slice(0, 4)).concat(pays.map(p => String(p.paid_on || '').slice(0, 4))).filter(Boolean).concat([new Date().toISOString().slice(0, 4)]))].sort().reverse();
    const monthsOf = y => [...new Set(exps.filter(e => String(e.spent_on || '').startsWith(y)).map(e => ym(e.spent_on)))].sort().reverse();
    const taxOpts = years.flatMap(y => [[y, t('bizWholeYear').replace('{y}', y)], ...monthsOf(y).map(k => [k, new Date(k + '-15T12:00').toLocaleDateString(loc(), { month: 'long', year: 'numeric' })])]);
    const tx = taxRows(B, BIZ.tax);

    const P = [['month', t('bizThisMonth')], ['last', t('bizLastMonth')], ['year', t('bizThisYear')], ['all', t('bizAll')]];
    return `<main><div class="wrap biz">
    <div class="secthead"><h1>${t('bizT')}</h1></div>
    <div class="filters" role="group" aria-label="${t('bizPeriod')}">${P.map(([k, l]) => `<button data-bizper="${k}" class="${BIZ.per === k ? 'on' : ''}" aria-pressed="${BIZ.per === k}">${l}</button>`).join('')}</div>
    <section class="card kpis">
      <div class="kpi"><small>${t('collected')}</small><b>${m0(col)}</b></div>
      <div class="kpi"><small>${t('spent')}</small><b>${m0(spent)}</b></div>
      <div class="kpi big"><small>${t('bizNet')}</small><b class="${col - spent < 0 ? 'neg' : 'pos'}">${m0(col - spent)}</b></div>
      <div class="kpi"><small>${t('receivable')}</small><b>${m0(toCol)}</b><em>${t('bizAllProjects')}</em></div>
      <div class="kpi"><small>${t('bizExpProfit')}</small><b class="${expProfit < 0 ? 'neg' : 'pos'}">${m0(expProfit)}</b><em>${active.length} ${t('bizActive')}</em></div>
    </section>
    <section class="card"><h2>${t('bizAttention')}</h2>${attRows || `<p class="sub">${t('bizAllGood')}</p>`}</section>
    <section class="card"><h2>${t('bizMonths')}</h2>${chart}</section>
    <div class="bizgrid">
      <section class="card"><h2>${t('bizNext')}</h2><p class="sub">${t('bizNextSub')}</p>${nextRows || `<p class="sub">${t('none')}</p>`}${next.length ? `<div class="ln" style="margin-top:8px"><span>${t('bizTotal')}</span><b>${m0(next.reduce((a, n) => a + n.amt, 0))}</b></div>` : ''}</section>
      <section class="card"><h2>${t('bizBySvc')}</h2><p class="sub">${t('bizBySvcSub')}</p>${svcRows || `<p class="sub">${t('none')}</p>`}</section>
    </div>
    <section class="card"><h2>${t('taxT')}</h2><p class="sub">${t('taxSub')}</p>
      <label class="taxsel">${t('bizPeriod')}<select id="taxper">${taxOpts.map(([v, l]) => `<option value="${v}"${v === BIZ.tax ? ' selected' : ''}>${esc(l)}</option>`).join('')}</select></label>
      <div class="lns">${tx.cats.map(([k, v]) => `<div class="ln"><span>${esc(k)}</span><b>${m2(v)}</b></div>`).join('')}<div class="ln"><span><b>${t('taxExpenses')}</b> (${tx.exp.length})</span><b>${m2(tx.total)}</b></div><div class="ln"><span>${t('taxIncome')} (${tx.pay.length})</span><b>${m2(tx.income)}</b></div>${tx.noRc ? `<div class="ln"><span class="neg">${t('taxNoRc')}</span><b>${tx.noRc}</b></div>` : ''}</div>
      <div class="acts"><button class="primary" data-tax="pdf">${t('taxPdf')}</button><button class="btn2" data-tax="csv">${t('taxCsv')}</button><button class="btn2" data-tax="zip">${t('taxZip')}</button></div>
      <p class="hint">${t('taxHint')}</p></section>
    </div></main>`;
  }

  function taxRows(B, per) {
    B = realOnly(B);
    const inP = d => String(d || '').startsWith(per);
    const exp = B.flatMap(b => (b.expenses || []).filter(e => inP(e.spent_on)).map(e => ({ e, b, cat: ((b.budget || []).find(x => x.id === e.budget_id) || {}).category || t('noCat') }))).sort((a, b) => String(a.e.spent_on).localeCompare(String(b.e.spent_on)));
    const pay = B.flatMap(b => b.payments.filter(p => inP(p.paid_on)).map(p => ({ p, b }))).sort((a, b) => String(a.p.paid_on).localeCompare(String(b.p.paid_on)));
    const cm = {}; exp.forEach(x => { cm[x.cat] = (cm[x.cat] || 0) + (+x.e.amount || 0); });
    return { exp, pay, cats: Object.entries(cm).sort((a, b) => b[1] - a[1]), total: exp.reduce((a, x) => a + (+x.e.amount || 0), 0), income: pay.reduce((a, x) => a + (+x.p.amount || 0), 0), noRc: exp.filter(x => !x.e.receipt).length };
  }
  const csvCell = v => { const s = String(v ?? ''); return /[",\n;]/.test(s) || /^[=+\-@]/.test(s) ? '"' + (/^[=+\-@]/.test(s) ? "'" : '') + s.replace(/"/g, '""') + '"' : s; };
  const save = (blob, name) => { const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); };
  const fname = (per, ext) => `Sonec-${S.L === 'en' ? 'expenses' : 'gastos'}-${per}.${ext}`;
  const rcName = (x, i) => `${String(i + 1).padStart(3, '0')}_${x.e.spent_on || ''}_${String(x.e.vendor || x.e.description || 'recibo').replace(/[^\w\-]+/g, '-').slice(0, 30)}`;

  async function exportTax(kind, B, settings) {
    const per = BIZ.tax, tx = taxRows(B, per);
    if (kind === 'csv') {
      const head = [t('date'), t('taxType'), t('project'), t('client'), t('store'), t('desc'), t('cat'), t('amt'), t('receipt')];
      const rows = [...tx.exp.map((x, i) => [x.e.spent_on, t('taxExpense'), x.b.project.title, x.b.project.client_name, x.e.vendor, x.e.description, x.cat, (+x.e.amount || 0).toFixed(2), x.e.receipt ? rcName(x, i) : '']),
        ...tx.pay.map(x => [x.p.paid_on, t('taxPayment'), x.b.project.title, x.b.project.client_name, '', x.p.note, '', (+x.p.amount || 0).toFixed(2), ''])];
      save(new Blob(['﻿' + [head, ...rows].map(r => r.map(csvCell).join(',')).join('\r\n')], { type: 'text/csv;charset=utf-8' }), fname(per, 'csv'));
      return;
    }
    if (kind === 'zip') {
      if (!window.JSZip) await new Promise((ok, no) => { const s = document.createElement('script'); s.src = 'vendor/jszip.min.js'; s.onload = ok; s.onerror = no; document.head.appendChild(s); });
      const zip = new JSZip(), list = tx.exp.map((x, i) => [x, i]).filter(([x]) => x.e.receipt);
      if (!list.length) { S.toast(t('taxNoReceipts')); return; }
      let done = 0, miss = 0;
      for (const [x, i] of list) {
        try { const u = await API.receiptUrl(x.e.receipt); const r = await fetch(u); if (!r.ok) throw 0; const ext = /\.pdf$/i.test(x.e.receipt) ? 'pdf' : 'jpg'; zip.file(`${rcName(x, i)}.${ext}`, await r.blob()); done++; } catch (_) { miss++; }
        S.toast(t('taxZipping').replace('{x}', done + miss).replace('{y}', list.length));
      }
      save(await zip.generateAsync({ type: 'blob' }), fname(per, 'zip'));
      if (miss) S.toast(t('taxZipMiss').replace('{x}', miss));
      return;
    }
    // PDF resumen
    const { jsPDF } = window.jspdf, d = new jsPDF({ unit: 'pt', format: 'letter' }), W = 612, M = 48;
    let y = 56;
    const need = h => { if (y + h > 740) { d.addPage(); y = 56; } };
    const perL = per.length === 4 ? t('bizWholeYear').replace('{y}', per) : new Date(per + '-15T12:00').toLocaleDateString(loc(), { month: 'long', year: 'numeric' });
    d.setFont('helvetica', 'bold'); d.setFontSize(18); d.text(`${settings.company || 'Grupo Sonec'} · ${t('taxT')}`, M, y); y += 20;
    d.setFont('helvetica', 'normal'); d.setFontSize(11); d.setTextColor(100); d.text(`${perL} · ${t('taxMade')} ${new Date().toLocaleDateString(loc())}`, M, y); y += 26; d.setTextColor(20);
    const row = (a, b, bold) => { need(18); d.setFont('helvetica', bold ? 'bold' : 'normal'); d.text(String(a), M, y); d.text(String(b), W - M, y, { align: 'right' }); y += 18; };
    d.setFontSize(12); d.setFont('helvetica', 'bold'); d.text(t('taxSummary'), M, y); y += 18; d.setFontSize(10.5);
    row(t('taxIncome'), m2(tx.income)); row(t('taxExpenses'), m2(tx.total)); row(t('bizNet'), m2(tx.income - tx.total), true); y += 8;
    d.setFontSize(12); d.setFont('helvetica', 'bold'); need(30); d.text(t('taxByCat'), M, y); y += 18; d.setFontSize(10.5);
    tx.cats.forEach(([k, v]) => row(k, m2(v)));
    const byM = {}; tx.exp.forEach(x => { const k = ym(x.e.spent_on); byM[k] = (byM[k] || 0) + (+x.e.amount || 0); });
    if (per.length === 4) { y += 8; d.setFontSize(12); d.setFont('helvetica', 'bold'); need(30); d.text(t('taxByMonth'), M, y); y += 18; d.setFontSize(10.5); Object.keys(byM).sort().forEach(k => row(new Date(k + '-15T12:00').toLocaleDateString(loc(), { month: 'long' }), m2(byM[k]))); }
    y += 10; d.setFontSize(12); d.setFont('helvetica', 'bold'); need(40); d.text(t('taxDetail'), M, y); y += 16; d.setFontSize(8.5);
    const cols = [M, M + 58, M + 190, M + 300, M + 430]; d.setTextColor(100);
    [t('date'), t('project'), t('store'), t('cat'), t('receipt')].forEach((h, i) => d.text(h, cols[i], y)); d.text(t('amt'), W - M, y, { align: 'right' }); y += 12; d.setTextColor(20); d.setFont('helvetica', 'normal');
    const cut = (s, n) => { s = String(s || ''); return s.length > n ? s.slice(0, n - 1) + '…' : s; };
    tx.exp.forEach((x, i) => { need(13); d.text(String(x.e.spent_on || ''), cols[0], y); d.text(cut(x.b.project.title, 26), cols[1], y); d.text(cut(x.e.vendor || x.e.description, 22), cols[2], y); d.text(cut(x.cat, 24), cols[3], y); d.text(x.e.receipt ? String(i + 1).padStart(3, '0') : '-', cols[4], y); d.text(m2(x.e.amount), W - M, y, { align: 'right' }); y += 13; });
    y += 14; need(30); d.setFontSize(8.5); d.setTextColor(110); d.text(d.splitTextToSize(t('taxPdfNote'), W - 2 * M), M, y);
    d.save(fname(per, 'pdf'));
  }

  S.biz = { view, exportTax, state: BIZ };
})();
