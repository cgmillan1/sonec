/* Sonec · Equipo: Victor's view of his subcontractors in admin.html.
   Where the team is now (map), who is at which job, their day (time, location checks, photos, steps),
   hours per week, pay by the hour (booked as Labor in each project's expenses), and creating
   subcontractors with a private link to send by WhatsApp. Only the owner sees this (RLS by owner). */
(function () {
  const S = window.SONEC, esc = S.esc;
  const TX = {
    es: {
      nav: 'Equipo', title: 'Tu equipo ahora', workingN: '{n} trabajando ahora', workingN1: '1 trabajando ahora', nobodyNow: 'Nadie trabajando ahora',
      mapL: 'Mapa de las obras con la gente que está en cada una', legendOn: 'persona trabajando', legendOff: 'obra', noSites: 'Pon la ubicación de cada obra (en el proyecto, pestaña Cliente) para verla en el mapa y contar el tiempo.',
      tTeam: 'Equipo', tTeamS: 'trabajando', tWeek: 'Semana', tWeekS: 'horas esta semana', tPay: 'Pagos', tPayS: 'por pagar', tAdd: 'Agregar', tAddS: 'subcontratista',
      who: '¿Dónde está cada uno?', atJob: 'en {j} desde {t}', unconfirmed: 'sin confirmar desde {t}', leftAt: 'se fue {t}', notYet: 'no ha llegado hoy', inactive: 'link apagado', none: 'Todavía no tienes subcontratistas. Agrega el primero y mándale su link por WhatsApp.',
      week: 'Semana', thisWeek: 'Esta semana', lastWeek: 'Semana pasada', hours: 'Horas', notSent: '{n} días sin enviar', notSent1: '1 día sin enviar',
      toPay: 'Por pagar', payHelp: 'Solo cuentan los días que la persona ya envió.', nothingToPay: 'No hay nada por pagar.', pay: 'Pagar', payT: 'Confirmar pago', payQ: '¿Le pagaste {a} a {n}? ({h} h a {r}/h)', how: 'Cómo pagaste', yesPaid: 'Sí, ya le pagué', paid: 'Pagado y anotado como Mano de obra en cada proyecto', history: 'Pagos hechos', noPays: 'Todavía no hay pagos.',
      add: 'Agregar subcontratista', edit: 'Editar', name: 'Nombre', phone: 'Celular', trade: 'Oficio', rate: 'Pago por hora (USD)', lang: 'Idioma de su app', jobs: 'Obras asignadas', save: 'Guardar', cancel: 'Cancelar', close: 'Cerrar', saved: 'Guardado',
      nameReq: 'Escribe el nombre.', rateHint: 'Solo tú ves esto. La persona nunca ve precios ni pagos.',
      link: 'Su link personal', share: 'Mandar por WhatsApp', copy: 'Copiar link', copied: 'Copiado', rotate: 'Cambiar link', rotateQ: 'El link viejo dejará de funcionar. ¿Cambiarlo?', rotated: 'Link nuevo listo. Mándaselo otra vez.', off: 'Apagar link', on: 'Encender link', offQ: '¿Apagar el link? La persona ya no podrá entrar ni contar tiempo.',
      waMsg: 'Hola {n}, este es tu link de Sonec{j}:\n{l}\n\nCómo funciona:\n1. Ábrelo cuando llegues a la obra y déjalo abierto.\n2. El tiempo empieza y para solo con tu ubicación.\n3. Sube fotos y marca los pasos que termines.\n4. Al terminar el día toca "Enviar mi día".\n\nGuárdalo, es el mismo link todos los días.', waFor: ' para la obra {j}',
      pTitle: 'Equipo en esta obra', pSub: 'Asigna a quien va a trabajar aquí y mándale su link. Solo ve esta obra y sus pasos, nunca precios.', pNone: 'Nadie asignado todavía.', pAssign: 'Asignar a alguien...', pNew: '+ Nuevo subcontratista', pAssigned: '{n} asignado a esta obra. Mándale su link.', pRemove: 'Quitar de esta obra', pRemoveQ: '¿Quitar a {n} de esta obra? Ya no la verá en su link.', pRemoved: 'Quitado de esta obra', pSend: 'WhatsApp', pNoSite: 'Falta la ubicación de la obra: sin ella no se cuenta el tiempo.', pSetSite: 'Ponerla ahora', pNoPhone: 'Sin celular: copia el link y mándaselo.',
      today: 'Hoy', day: 'Día', noTime: 'Sin tiempo este día.', noWeek: 'Nadie tiene horas esta semana.', checks: 'Ubicación', noChecks: 'Sin comprobaciones.', okAt: 'en la obra', farAt: 'lejos', photos: 'Fotos', noPhotos: 'Sin fotos.', steps: 'Pasos terminados', noSteps: 'Sin pasos.', open: 'contando', mat: 'material', cut: 'última confirmación', claimed: 'hora puesta por la persona', fixed: 'corregido', paidTag: 'pagado',
      fix: 'Corregir', fixT: 'Corregir horas', inT: 'Llegada', outT: 'Salida', fixedT: 'Horas corregidas', delEntry: 'Borrar este tiempo', delQ: '¿Borrar este tiempo?',
      sent: 'enviado', unsent: 'sin enviar', days: 'Días', site: 'Ubicación de la obra', siteHelp: 'El tiempo del equipo cuenta solo dentro de este radio.', siteSet: 'Puesta', siteMissing: 'Falta poner la ubicación', siteFind: 'Buscar por la dirección', siteHere: 'Usar mi ubicación', siteRadius: 'Radio', siteOk: 'Ubicación de la obra guardada', siteNoAddr: 'Primero escribe la dirección del proyecto.', siteNotFound: 'No encontré esa dirección. Usa "Usar mi ubicación" estando en la obra.', siteMap: 'Ver en el mapa', noGps: 'No se pudo leer tu ubicación.',
      notes: 'Notas', noNotes: 'Sin notas.', newNotes: '{n} nota nueva', newNotesN: '{n} notas nuevas',
      doneBy: 'terminado por {n}', methods: ['Zelle', 'Efectivo', 'Cheque', 'Transferencia'], err: 'Algo falló. Inténtalo otra vez.', loading: 'Cargando...',
      dayNames: ['dom', 'lun', 'mar', 'mié', 'jue', 'vie', 'sáb']
    },
    en: {
      nav: 'Team', title: 'Your team now', workingN: '{n} working now', workingN1: '1 working now', nobodyNow: 'Nobody working now',
      mapL: 'Map of the jobs with the people at each one', legendOn: 'person working', legendOff: 'job', noSites: "Set each job's location (in the project, Client tab) to see it on the map and count time.",
      tTeam: 'Team', tTeamS: 'working', tWeek: 'Week', tWeekS: 'hours this week', tPay: 'Payments', tPayS: 'to pay', tAdd: 'Add', tAddS: 'subcontractor',
      who: 'Where is everyone?', atJob: 'at {j} since {t}', unconfirmed: 'not confirmed since {t}', leftAt: 'left {t}', notYet: "hasn't arrived today", inactive: 'link off', none: "You don't have subcontractors yet. Add the first one and send their link by WhatsApp.",
      week: 'Week', thisWeek: 'This week', lastWeek: 'Last week', hours: 'Hours', notSent: '{n} days not sent', notSent1: '1 day not sent',
      toPay: 'To pay', payHelp: 'Only days the person already sent count.', nothingToPay: 'Nothing to pay.', pay: 'Pay', payT: 'Confirm payment', payQ: 'Did you pay {n} {a}? ({h} h at {r}/h)', how: 'How you paid', yesPaid: 'Yes, I paid', paid: 'Paid and booked as Labor in each project', history: 'Payments made', noPays: 'No payments yet.',
      add: 'Add subcontractor', edit: 'Edit', name: 'Name', phone: 'Cell phone', trade: 'Trade', rate: 'Pay per hour (USD)', lang: 'Language of their app', jobs: 'Assigned jobs', save: 'Save', cancel: 'Cancel', close: 'Close', saved: 'Saved',
      nameReq: 'Write the name.', rateHint: 'Only you see this. The person never sees prices or payments.',
      link: 'Their personal link', share: 'Send by WhatsApp', copy: 'Copy link', copied: 'Copied', rotate: 'Change link', rotateQ: 'The old link will stop working. Change it?', rotated: 'New link ready. Send it again.', off: 'Turn link off', on: 'Turn link on', offQ: 'Turn the link off? The person will not be able to get in or count time.',
      waMsg: 'Hi {n}, this is your Sonec link{j}:\n{l}\n\nHow it works:\n1. Open it when you get to the job and keep it open.\n2. Time starts and stops by itself with your location.\n3. Upload photos and check off the steps you finish.\n4. At the end of the day tap "Send my day".\n\nSave it, it is the same link every day.', waFor: ' for the job {j}',
      pTitle: 'Team on this job', pSub: 'Assign who will work here and send them their link. They only see this job and its steps, never prices.', pNone: 'Nobody assigned yet.', pAssign: 'Assign someone...', pNew: '+ New subcontractor', pAssigned: '{n} assigned to this job. Send them their link.', pRemove: 'Remove from this job', pRemoveQ: 'Remove {n} from this job? They will no longer see it in their link.', pRemoved: 'Removed from this job', pSend: 'WhatsApp', pNoSite: "The job location is missing: without it time isn't counted.", pSetSite: 'Set it now', pNoPhone: 'No cell phone: copy the link and send it.',
      today: 'Today', day: 'Day', noTime: 'No time this day.', noWeek: 'Nobody has hours this week.', checks: 'Location', noChecks: 'No checks.', okAt: 'at the job', farAt: 'away', photos: 'Photos', noPhotos: 'No photos.', steps: 'Steps finished', noSteps: 'No steps.', open: 'counting', mat: 'materials', cut: 'last confirmation', claimed: 'time set by the person', fixed: 'fixed', paidTag: 'paid',
      fix: 'Fix', fixT: 'Fix hours', inT: 'Arrival', outT: 'Leave', fixedT: 'Hours fixed', delEntry: 'Delete this time', delQ: 'Delete this time?',
      sent: 'sent', unsent: 'not sent', days: 'Days', site: 'Job location', siteHelp: "The team's time only counts inside this radius.", siteSet: 'Set', siteMissing: 'Location not set yet', siteFind: 'Find by the address', siteHere: 'Use my location', siteRadius: 'Radius', siteOk: 'Job location saved', siteNoAddr: "Write the project's address first.", siteNotFound: 'Could not find that address. Use "Use my location" while at the job.', siteMap: 'See on the map', noGps: "Couldn't read your location.",
      notes: 'Notes', noNotes: 'No notes.', newNotes: '{n} new note', newNotesN: '{n} new notes',
      doneBy: 'finished by {n}', methods: ['Zelle', 'Cash', 'Check', 'Bank transfer'], err: 'Something went wrong. Try again.', loading: 'Loading...',
      dayNames: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
    }
  };
  const t = (k, v) => { let s = (TX[S.L] || TX.es)[k] ?? k; if (v) for (const a in v) s = s.split('{' + a + '}').join(v[a]); return s; };
  const loc = () => (S.L === 'en' ? 'en-US' : 'es-MX');
  const m0 = n => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(Math.round(+n || 0));
  const m2 = n => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(+n || 0);
  const tm = iso => new Date(iso).toLocaleTimeString(loc(), { hour: 'numeric', minute: '2-digit' });
  const dkey = d => { d = new Date(d); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
  const dname = k => { const d = new Date(k + 'T12:00:00'); return t('dayNames')[d.getDay()] + ' ' + d.getDate(); };
  const hrs = e => Math.max(0, ((e.out_at ? new Date(e.out_at) : new Date()) - new Date(e.in_at)) / 36e5);
  const hm = h => { const m = Math.round(h * 60); return Math.floor(m / 60) + ':' + String(m % 60).padStart(2, '0'); };
  const ini = n => String(n || '?').replace(/\(.*\)/, '').trim().split(/\s+/).slice(0, 2).map(w => w[0]).join('').toUpperCase();
  const short = n => String(n || '').replace(/ \(.*\)$/, '');
  const monday = d => { const x = new Date(d); x.setHours(0, 0, 0, 0); x.setDate(x.getDate() - ((x.getDay() + 6) % 7)); return x; };
  const hhmm = d => String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0');
  const linkOf = c => new URL('equipo.html?t=' + c.token, location.href).href;
  const waLink = (c, p) => { const L = TX[c.lang === 'en' ? 'en' : 'es']; const j = p ? L.waFor.replace('{j}', short(p.title || '')) : '';
    return 'https://wa.me/' + S.intl(c.phone) + '?text=' + encodeURIComponent(L.waMsg.replace('{n}', short(c.name).split(' ')[0]).replace('{j}', j).replace('{l}', linkOf(c))); };
  const newTok = () => [...crypto.getRandomValues(new Uint8Array(18))].map(b => b.toString(16).padStart(2, '0')).join('');

  const st = { D: null, loading: false, wk: 'now', person: null, dayK: null, B: [], rerender: () => {}, reload: async () => {} };
  let map = null;

  async function load(force) {
    if (st.loading || (st.D && !force)) return;
    st.loading = true;
    try { st.D = await API.crewLoad(); } catch (x) { console.warn(x); } finally { st.loading = false; }
    st.rerender();
  }
  const crew = id => st.D && st.D.crew.find(c => c.id === id);
  const proj = id => { const b = st.B.find(x => x.project.id === id); return b && b.project; };
  const entriesOf = id => st.D.entries.filter(e => e.crew_id === id);
  const notesOf = id => (st.D.notes || []).filter(n => n.crew_id === id);
  const unseenN = id => notesOf(id).filter(n => !n.seen).length;
  const noteBadge = id => { const n = unseenN(id); return n ? ` <span class="tmnew">${n === 1 ? t('newNotes', { n }) : t('newNotesN', { n })}</span>` : ''; };
  const openOf = id => st.D.entries.find(e => e.crew_id === id && !e.out_at);
  const sentAt = (id, k) => (st.D.days.find(d => d.crew_id === id && d.day === k) || {}).sent_at;
  const owedOf = c => { const es = entriesOf(c.id).filter(e => e.out_at && !e.pay_id && sentAt(c.id, dkey(e.in_at))); const h = es.reduce((a, e) => a + hrs(e), 0); return { es, h, amt: Math.round(h * c.rate * 100) / 100 }; };
  const weekH = (id, from) => { const to = new Date(from.getTime() + 7 * 864e5); return entriesOf(id).filter(e => new Date(e.in_at) >= from && new Date(e.in_at) < to).reduce((a, e) => a + hrs(e), 0); };
  // "Confirmed" means the phone said they were inside the job in the last 5 minutes
  const fresh = e => e && e.last_ok_at && Date.now() - new Date(e.last_ok_at) < 5 * 60000;

  function statusOf(c) {
    if (!c.active) return { cls: 'none', txt: t('inactive') };
    const o = openOf(c.id), p = o && proj(o.project_id);
    if (o) return fresh(o) ? { cls: 'on', txt: t('atJob', { j: short(p ? p.title : ''), t: tm(o.in_at) }) } : { cls: 'wa', txt: t('unconfirmed', { t: tm(o.last_ok_at || o.in_at) }) };
    const today = entriesOf(c.id).filter(e => dkey(e.in_at) === dkey(new Date())).sort((a, b) => a.in_at.localeCompare(b.in_at)).pop();
    return today ? { cls: 'left', txt: t('leftAt', { t: tm(today.out_at) }) } : { cls: 'none', txt: t('notYet') };
  }

  function view(B, opts) {
    st.B = B; Object.assign(st, opts || {});
    if (!st.D) { load(); return `<main><div class="wrap tm"><h1>${t('title')}</h1>${S.skeleton ? S.skeleton(3) : `<p>${t('loading')}</p>`}</div></main>`; }
    const C = st.D.crew.slice().sort((a, b) => (b.active - a.active) || a.name.localeCompare(b.name));
    const working = C.filter(c => c.active && openOf(c.id));
    const wk = monday(new Date()), owed = C.map(c => ({ c, ...owedOf(c) })).filter(x => x.amt > 0);
    const sites = B.filter(b => b.project.site_lat != null && b.project.status !== 'done');
    return `<main><div class="wrap tm">
      <section class="tmhero"><h1>${t('title')}</h1><p class="livec">${working.length ? `<span class="live"><i></i>${working.length === 1 ? t('workingN1') : t('workingN', { n: working.length })}</span>` : t('nobodyNow')}</p>
        ${sites.length ? `<div id="tmap" class="tmap" role="img" aria-label="${t('mapL')}"></div><p class="maplegend"><span class="lg on">JP</span> ${t('legendOn')} <span class="lg"></span> ${t('legendOff')}</p>` : `<p class="hint">${t('noSites')}</p>`}
      </section>
      <div class="tmtiles">
        <a class="tmtile" href="#tm-who"><b>${t('tTeam')}</b><span class="v">${working.length}/${C.filter(c => c.active).length}</span><small>${t('tTeamS')}</small></a>
        <a class="tmtile" href="#tm-week"><b>${t('tWeek')}</b><span class="v">${hm(C.reduce((a, c) => a + weekH(c.id, wk), 0))}</span><small>${t('tWeekS')}</small></a>
        <a class="tmtile" href="#tm-pay"><b>${t('tPay')}</b><span class="v">${m0(owed.reduce((a, x) => a + x.amt, 0))}</span><small>${t('tPayS')}</small></a>
        <button class="tmtile add" data-tm="add"><b>${t('tAdd')}</b><span class="v">+</span><small>${t('tAddS')}</small></button>
      </div>
      <section class="card" id="tm-who"><h2>${t('who')}</h2>
        ${C.length ? `<ul class="tmlist">${C.map(c => { const s = statusOf(c); return `<li><button class="tmrow" data-tm="person" data-id="${c.id}"><span class="tmav st-${s.cls}" aria-hidden="true">${esc(ini(c.name))}</span><span class="grow"><b>${esc(c.name)}</b>${c.trade ? ` <small class="mute">· ${esc(c.trade)}</small>` : ''}${noteBadge(c.id)}<br><small class="tm-${s.cls}">${esc(s.txt)}</small></span><span aria-hidden="true">›</span></button></li>`; }).join('')}</ul>` : `<p class="hint">${t('none')}</p><button class="primary" data-tm="add">${t('add')}</button>`}
      </section>
      <section class="card" id="tm-week"><div class="cardhead"><h2>${t('week')}</h2><div class="tmseg" role="group" aria-label="${t('week')}"><button data-tm="wk" data-v="now" aria-pressed="${st.wk === 'now'}">${t('thisWeek')}</button><button data-tm="wk" data-v="prev" aria-pressed="${st.wk === 'prev'}">${t('lastWeek')}</button></div></div>
        ${weekTable(C, st.wk === 'now' ? wk : new Date(wk.getTime() - 7 * 864e5))}
      </section>
      <section class="card" id="tm-pay"><h2>${t('toPay')}</h2><p class="sub">${t('payHelp')}</p>
        ${owed.length ? `<ul class="tmlist">${owed.map(x => `<li class="tmpay"><span class="tmav" aria-hidden="true">${esc(ini(x.c.name))}</span><span class="grow"><b>${esc(x.c.name)}</b><br><small class="mute">${hm(x.h)} h · ${m2(x.c.rate)}/h</small></span><b class="num">${m2(x.amt)}</b><button class="btn2 sm" data-tm="pay" data-id="${x.c.id}">${t('pay')}</button></li>`).join('')}</ul>` : `<p class="hint">${t('nothingToPay')}</p>`}
        <details><summary>${t('history')}</summary>${st.D.pays.length ? `<ul class="tmlist">${st.D.pays.map(p => `<li><span class="grow">${esc((crew(p.crew_id) || {}).name || '')}<br><small class="mute">${new Date(p.paid_at).toLocaleDateString(loc())} · ${esc(p.method)} · ${p.hours} h</small></span><b class="num">${m2(p.amount)}</b></li>`).join('')}</ul>` : `<p class="hint">${t('noPays')}</p>`}</details>
      </section>
    </div></main>`;
  }
  function weekTable(C, from) {
    const ks = [...Array(7)].map((_, i) => dkey(new Date(from.getTime() + i * 864e5)));
    const rows = C.map(c => { const per = ks.map(k => entriesOf(c.id).filter(e => dkey(e.in_at) === k).reduce((a, e) => a + hrs(e), 0)); const tot = per.reduce((a, b) => a + b, 0); const uns = ks.filter((k, i) => per[i] > 0 && !sentAt(c.id, k) && k !== dkey(new Date())).length; return { c, per, tot, uns }; }).filter(r => r.tot > 0);
    if (!rows.length) return `<p class="hint">${t('noWeek')}</p>`;
    return `<div class="tmscroll"><table class="tmtable"><thead><tr><th scope="col">${t('name')}</th>${ks.map(k => `<th scope="col">${dname(k)}</th>`).join('')}<th scope="col">${t('hours')}</th></tr></thead><tbody>${rows.map(r => `<tr><th scope="row"><button class="linkish" data-tm="person" data-id="${r.c.id}">${esc(short(r.c.name))}</button>${r.uns ? `<br><small class="tm-wa">${r.uns === 1 ? t('notSent1') : t('notSent', { n: r.uns })}</small>` : ''}</th>${r.per.map((h, i) => `<td>${h ? `<button class="linkish" data-tm="day" data-id="${r.c.id}" data-k="${ks[i]}">${hm(h)}</button>` : '·'}</td>`).join('')}<td><b>${hm(r.tot)}</b></td></tr>`).join('')}</tbody></table></div>`;
  }

  /* ---------- map ---------- */
  function mount() {
    if (map) { map.remove(); map = null; }
    const el = document.getElementById('tmap'); if (!el || !window.L || !st.D) return;
    const sites = st.B.filter(b => b.project.site_lat != null && b.project.status !== 'done').map(b => b.project);
    map = L.map(el, { zoomControl: true, attributionControl: true, scrollWheelZoom: false });
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 19, attribution: '© OpenStreetMap' }).addTo(map);
    const pts = [];
    sites.forEach(p => {
      const here = st.D.crew.filter(c => c.active && (openOf(c.id) || {}).project_id === p.id);
      const html = `<div class="tmk ${here.length ? 'on' : ''}">${here.length ? `<div class="tmkp">${here.slice(0, 4).map(c => `<i class="${fresh(openOf(c.id)) ? '' : 'wa'}">${esc(ini(c.name))}</i>`).join('')}</div>` : '<div class="tmkd"></div>'}<div class="tmkl">${esc(short(p.title || ''))}</div></div>`;
      const m = L.marker([p.site_lat, p.site_lng], { icon: L.divIcon({ className: 'tmkwrap', html, iconSize: [0, 0] }), keyboard: true, title: p.title || '' }).addTo(map);
      L.circle([p.site_lat, p.site_lng], { radius: p.site_radius || 150, color: here.length ? '#1f8a4c' : '#8a877f', weight: 1, fillOpacity: .08 }).addTo(map);
      m.bindPopup(`<b>${esc(p.title || '')}</b><br>${here.length ? here.map(c => `<span class="tpp"><span class="tppd"></span>${esc(c.name)} · ${tm(openOf(c.id).in_at)}</span>`).join('<br>') : esc(t('legendOff'))}`);
      pts.push([p.site_lat, p.site_lng]);
    });
    if (pts.length === 1) map.setView(pts[0], 15); else map.fitBounds(pts, { padding: [40, 40], maxZoom: 15 });
  }

  /* ---------- dialogs ---------- */
  function dlg(html, onOpen) {
    document.querySelector('dialog.tmdlg')?.remove();
    const d = document.createElement('dialog'); d.className = 'tmdlg'; d.innerHTML = `<div class="tmdlg-in">${html}<button class="btn2 tmclose" data-tm="close">${t('close')}</button></div>`;
    document.body.append(d); d.addEventListener('close', () => d.remove()); d.addEventListener('click', e => { if (e.target === d) d.close(); });
    d.showModal(); onOpen && onOpen(d); return d;
  }
  const close = () => document.querySelector('dialog.tmdlg')?.close();
  const toast = m => (S.toast ? S.toast(m) : alert(m));

  function personDlg(id, k) {
    const c = crew(id); if (!c) return;
    if (!k) { const un = notesOf(id).filter(n => !n.seen).pop(); k = un ? dkey(un.created_at) : dkey(new Date()); }
    st.person = id; st.dayK = k;
    const es = entriesOf(id).filter(e => dkey(e.in_at) === k).sort((a, b) => a.in_at.localeCompare(b.in_at));
    const ch = st.D.checks.filter(x => x.crew_id === id && dkey(x.at) === k);
    const ph = st.D.photos.filter(x => x.crew_id === id && dkey(x.taken_at) === k);
    const nts = notesOf(id).filter(n => dkey(n.created_at) === k);
    const steps = st.B.flatMap(b => b.steps.filter(s => s.done_by === id && s.done_at && dkey(s.done_at) === k).map(s => ({ s, p: b.project })));
    const days = [...new Set(entriesOf(id).map(e => dkey(e.in_at)).concat(notesOf(id).map(n => dkey(n.created_at)), dkey(new Date())))].sort().reverse().slice(0, 14);
    const s = statusOf(c), ow = owedOf(c);
    const tag = e => e.pay_id ? t('paidTag') : e.how === 'material' ? t('mat') : e.fixed ? t('fixed') : e.claimed ? t('claimed') : e.cut ? t('cut') : '';
    dlg(`<div class="who2h"><span class="tmav st-${s.cls}" aria-hidden="true">${esc(ini(c.name))}</span><div><h2>${esc(c.name)}</h2><small class="tm-${s.cls}">${esc(s.txt)}</small></div></div>
      <div class="tmact">${c.phone ? `<a class="btn2 sm" href="tel:${esc(S.intl(c.phone))}">${esc(S.fmtPhone(c.phone))}</a>` : ''}<button class="btn2 sm" data-tm="edit" data-id="${c.id}">${t('edit')}</button>${ow.amt > 0 ? `<button class="btn2 sm" data-tm="pay" data-id="${c.id}">${t('pay')} ${m2(ow.amt)}</button>` : ''}</div>
      <label class="tmday">${t('day')} <select data-tm="dayk" data-id="${c.id}">${days.map(x => `<option value="${x}" ${x === k ? 'selected' : ''}>${dname(x)}${sentAt(id, x) ? ' · ' + t('sent') : entriesOf(id).some(e => dkey(e.in_at) === x) ? ' · ' + t('unsent') : ''}</option>`).join('')}</select></label>
      <h3>${t('notes')}</h3>${nts.length ? `<ul class="tmlist tmnotes">${nts.map(n => `<li><span class="grow">${esc(n.body)}<br><small class="mute">${tm(n.created_at)}${n.project_id && proj(n.project_id) ? ' · ' + esc(short(proj(n.project_id).title || '')) : ''}</small></span>${n.seen ? '' : '<span class="tmnew">•</span>'}</li>`).join('')}</ul>` : `<p class="hint">${t('noNotes')}</p>`}
      <h3>${t('hours')}</h3>${es.length ? `<ul class="tmlist">${es.map(e => `<li><span class="tmdot ${tag(e) && !e.pay_id ? 'wa' : 'ok'}"></span><span class="grow">${esc(short((proj(e.project_id) || {}).title || ''))}<br><small class="mute">${tm(e.in_at)} – ${e.out_at ? tm(e.out_at) : t('open')}${e.note ? ' · ' + esc(e.note) : ''}${tag(e) ? ` · <span class="${e.pay_id ? '' : 'tm-wa'}">${tag(e)}</span>` : ''}</small></span><b class="num">${hm(hrs(e))}</b>${e.pay_id ? '' : `<button class="btn2 sm" data-tm="fix" data-id="${e.id}">${t('fix')}</button>`}</li>`).join('')}</ul><p class="tmtot">${hm(es.reduce((a, e) => a + hrs(e), 0))} h</p>` : `<p class="hint">${t('noTime')}</p>`}
      <h3>${t('checks')}</h3>${ch.length ? `<ul class="tmchips">${ch.map(x => `<li class="${x.ok ? 'ok' : 'wa'}">${tm(x.at)} · ${x.ok ? t('okAt') : t('farAt')}</li>`).join('')}</ul>` : `<p class="hint">${t('noChecks')}</p>`}
      <h3>${t('photos')}</h3>${ph.length ? `<div class="tmph">${ph.map(x => `<a href="${esc(API.photoUrl(x.path))}" target="_blank" rel="noopener"><img src="${esc(API.photoUrl(x.path))}" alt="${esc(tm(x.taken_at))}" loading="lazy">${x.ok != null ? `<span class="pdot ${x.ok ? 'ok' : 'wa'}"></span>` : ''}</a>`).join('')}</div>` : `<p class="hint">${t('noPhotos')}</p>`}
      <h3>${t('steps')}</h3>${steps.length ? `<ul class="tmlist">${steps.map(x => `<li><span class="tmdot ok"></span><span class="grow">${esc(x.s.title)}<br><small class="mute">${esc(short(x.p.title || ''))} · ${tm(x.s.done_at)}</small></span></li>`).join('')}</ul>` : `<p class="hint">${t('noSteps')}</p>`}`);
    markSeen(nts);
  }
  async function markSeen(list) {
    const ids = list.filter(n => !n.seen).map(n => n.id); if (!ids.length) return;
    try { await Promise.all(ids.map(i => API.update('crew_notes', i, { seen: true }))); list.forEach(n => n.seen = true); st.rerender(); } catch (_) {}
  }
  function editDlg(id, preJob) {
    const c = id ? crew(id) : { name: '', phone: '', trade: '', rate: '', lang: 'es', active: true };
    const assigned = id ? st.D.jobs.filter(j => j.crew_id === id).map(j => j.project_id) : preJob ? [preJob] : [];
    const active = st.B.filter(b => b.project.status !== 'done' || assigned.includes(b.project.id));
    dlg(`<h2>${id ? t('edit') : t('add')}</h2><form id="tmform" data-id="${id || ''}" novalidate>
      <label>${t('name')}<input name="name" required maxlength="80" value="${esc(c.name)}" autocomplete="off"></label>
      <div class="grid2"><label>${t('phone')}<input name="phone" type="tel" maxlength="30" value="${esc(c.phone)}"></label><label>${t('trade')}<input name="trade" maxlength="60" value="${esc(c.trade)}"></label>
      <label>${t('rate')}<input name="rate" type="number" min="0" max="999" step="0.5" inputmode="decimal" value="${esc(c.rate)}"></label><label>${t('lang')}<select name="lang"><option value="es" ${c.lang === 'es' ? 'selected' : ''}>Español</option><option value="en" ${c.lang === 'en' ? 'selected' : ''}>English</option></select></label></div>
      <p class="hint">${t('rateHint')}</p>
      <fieldset class="tmjobs"><legend>${t('jobs')}</legend>${active.map(b => `<label class="tmck"><input type="checkbox" name="job" value="${b.project.id}" ${assigned.includes(b.project.id) ? 'checked' : ''}> <span>${esc(b.project.title || '·')}${b.project.is_test ? ' · PRUEBA' : ''}<small class="mute">${b.project.site_lat == null ? ' · ' + t('siteMissing') : ''}</small></span></label>`).join('')}</fieldset>
      <div class="tmact"><button class="primary" type="submit">${t('save')}</button></div></form>
      ${id ? `<h3>${t('link')}</h3><div class="linkbox"><code class="tmlink">${esc(linkOf(c))}</code></div>
      <div class="tmact">${c.phone ? `<a class="primary" target="_blank" rel="noopener" href="${esc(waLink(c))}">${t('share')}</a>` : ''}<button class="btn2" data-tm="copy" data-id="${c.id}">${t('copy')}</button><button class="btn2" data-tm="rotate" data-id="${c.id}">${t('rotate')}</button><button class="btn2 ${c.active ? 'danger' : ''}" data-tm="active" data-id="${c.id}">${c.active ? t('off') : t('on')}</button></div>` : ''}`,
      d => d.querySelector('input[name=name]').focus());
  }
  function payDlg(id) {
    const c = crew(id), ow = owedOf(c); if (!ow.amt) return;
    dlg(`<h2>${t('payT')}</h2><p>${esc(t('payQ', { n: c.name, a: m2(ow.amt), h: hm(ow.h), r: m2(c.rate) }))}</p><form id="tmpay" data-id="${id}"><label>${t('how')}<select name="m">${t('methods').map(m => `<option>${m}</option>`).join('')}</select></label><div class="tmact"><button class="primary" type="submit">${t('yesPaid')}</button></div></form>`);
  }
  function fixDlg(eid) {
    const e = st.D.entries.find(x => x.id === eid); if (!e) return;
    const a = new Date(e.in_at), b = e.out_at ? new Date(e.out_at) : new Date();
    dlg(`<h2>${t('fixT')}</h2><p class="sub">${esc((crew(e.crew_id) || {}).name || '')} · ${dname(dkey(a))} · ${esc(short((proj(e.project_id) || {}).title || ''))}</p><form id="tmfix" data-id="${eid}"><div class="grid2"><label>${t('inT')}<input name="a" type="time" required value="${hhmm(a)}"></label><label>${t('outT')}<input name="b" type="time" required value="${hhmm(b)}"></label></div><div class="tmact"><button class="primary" type="submit">${t('save')}</button><button class="btn2 danger" type="button" data-tm="delentry" data-id="${eid}">${t('delEntry')}</button></div></form>`);
  }

  /* ---------- team on one project (project summary) ---------- */
  function projectCard(p) {
    if (!st.D) { load(); return ''; }
    const ids = st.D.jobs.filter(j => j.project_id === p.id).map(j => j.crew_id), mine = ids.map(crew).filter(Boolean);
    const others = st.D.crew.filter(c => c.active && !ids.includes(c.id));
    return `<section class="card tmproj" id="tm-proj"><h2>${t('pTitle')}</h2><p class="sub">${t('pSub')}</p>
      ${p.site_lat == null ? `<p class="tmwarn">${t('pNoSite')} <button class="linkish" data-tm="gosite">${t('pSetSite')}</button></p>` : ''}
      ${mine.length ? `<ul class="tmlist">${mine.map(c => { const s = statusOf(c); return `<li class="tmpc"><button class="tmrow" data-tm="person" data-id="${c.id}"><span class="tmav st-${s.cls}" aria-hidden="true">${esc(ini(c.name))}</span><span class="grow"><b>${esc(c.name)}</b>${c.trade ? ` <small class="mute">· ${esc(c.trade)}</small>` : ''}${noteBadge(c.id)}<br><small class="tm-${s.cls}">${esc(s.txt)}</small></span></button>
        <span class="tmpa">${c.phone ? `<a class="btn2 sm wa" href="${esc(waLink(c, p))}" target="_blank" rel="noopener">${t('pSend')}</a>` : ''}<button class="btn2 sm" data-tm="copy" data-id="${c.id}">${t('copy')}</button><button class="btn2 sm iconx" data-tm="unassign" data-id="${c.id}" data-p="${p.id}" aria-label="${esc(t('pRemove'))}: ${esc(c.name)}" title="${esc(t('pRemove'))}">✕</button></span></li>`; }).join('')}</ul>` : `<p class="hint">${t('pNone')}</p>`}
      <label class="tmassign"><span class="sr">${t('pAssign')}</span><select data-tm="assign" data-p="${p.id}"><option value="">${t('pAssign')}</option>${others.map(c => `<option value="${c.id}">${esc(c.name)}${c.trade ? ' · ' + esc(c.trade) : ''}</option>`).join('')}<option value="__new">${t('pNew')}</option></select></label>
    </section>`;
  }

  /* ---------- job site location (project, Client tab) ---------- */
  function siteCard(p) {
    const set = p.site_lat != null;
    return `<div class="card tmsite" id="tm-site"><h2>${t('site')}</h2><p class="sub">${t('siteHelp')}</p>
      <p class="${set ? 'tm-on' : 'tm-wa'}"><b>${set ? t('siteSet') : t('siteMissing')}</b>${set ? ` · <a href="https://www.google.com/maps?q=${p.site_lat},${p.site_lng}" target="_blank" rel="noopener">${t('siteMap')}</a>` : ''}</p>
      <div class="tmact"><button class="btn2" data-tm="sitefind" data-id="${p.id}">${t('siteFind')}</button><button class="btn2" data-tm="sitehere" data-id="${p.id}">${t('siteHere')}</button>
      <label class="tmrad">${t('siteRadius')} <select data-tm="siterad" data-id="${p.id}">${[100, 150, 250, 400].map(r => `<option value="${r}" ${(p.site_radius || 150) === r ? 'selected' : ''}>${r} m</option>`).join('')}</select></label></div></div>`;
  }
  async function saveSite(pid, patch) {
    const row = await API.update('projects', pid, patch);
    const b = st.B.find(x => x.project.id === pid); if (b) Object.assign(b.project, row || patch);
    toast(t('siteOk')); st.rerender();
  }
  const doneBy = s => s && s.done && s.done_by && crew(s.done_by) ? t('doneBy', { n: short(crew(s.done_by).name) }) : '';

  /* ---------- events (capture phase so the admin's own handlers never see them) ---------- */
  async function run(el, fn) { if (el.dataset.busy) return; el.dataset.busy = '1'; el.disabled = true; try { await fn(); } catch (x) { console.warn(x); toast(t('err')); } finally { delete el.dataset.busy; el.disabled = false; } }
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-tm]'); if (!b || b.tagName === 'SELECT') return;
    e.stopPropagation(); e.preventDefault();
    const a = b.dataset.tm, id = b.dataset.id;
    if (a === 'close') return close();
    if (a === 'wk') { st.wk = b.dataset.v; return st.rerender(); }
    if (a === 'person') return personDlg(id);
    if (a === 'day') return personDlg(id, b.dataset.k);
    if (a === 'add') return editDlg(null);
    if (a === 'edit') return editDlg(id);
    if (a === 'pay') return payDlg(id);
    if (a === 'fix') return fixDlg(id);
    if (a === 'gosite') { const pencil = document.querySelector('[data-ctab="project"][data-focus]'); if (pencil) { pencil.click(); setTimeout(() => document.getElementById('tm-site')?.scrollIntoView({ block: 'center' }), 120); } return; }
    if (a === 'unassign') { const c = crew(id); if (!confirm(t('pRemoveQ', { n: c.name }))) return; return run(b, async () => { await API.crewUnassign(id, b.dataset.p); await load(true); toast(t('pRemoved')); }); }
    if (a === 'copy') return run(b, async () => { await navigator.clipboard.writeText(linkOf(crew(id))); b.textContent = t('copied'); });
    if (a === 'rotate') { if (!confirm(t('rotateQ'))) return; return run(b, async () => { await API.update('crew', id, { token: newTok() }); await load(true); toast(t('rotated')); editDlg(id); }); }
    if (a === 'active') { const c = crew(id); if (c.active && !confirm(t('offQ'))) return; return run(b, async () => { await API.update('crew', id, { active: !c.active }); await load(true); editDlg(id); }); }
    if (a === 'delentry') { if (!confirm(t('delQ'))) return; return run(b, async () => { await API.remove('time_entries', id); close(); await load(true); if (st.person) personDlg(st.person, st.dayK); }); }
    if (a === 'sitehere') return run(b, async () => {
      const p = await new Promise(res => navigator.geolocation ? navigator.geolocation.getCurrentPosition(x => res(x.coords), () => res(null), { enableHighAccuracy: true, timeout: 15000 }) : res(null));
      if (!p) return toast(t('noGps'));
      await saveSite(id, { site_lat: +p.latitude.toFixed(6), site_lng: +p.longitude.toFixed(6) });
    });
    if (a === 'sitefind') return run(b, async () => {
      const p = proj(id) || (st.B.find(x => x.project.id === id) || {}).project; const q = (p && p.address || '').trim();
      if (!q) return toast(t('siteNoAddr'));
      const r = await fetch('https://nominatim.openstreetmap.org/search?format=json&limit=1&countrycodes=us&q=' + encodeURIComponent(q), { headers: { 'Accept-Language': S.L } });
      const j = r.ok ? await r.json() : [];
      if (!j.length) return toast(t('siteNotFound'));
      await saveSite(id, { site_lat: +(+j[0].lat).toFixed(6), site_lng: +(+j[0].lon).toFixed(6) });
    });
  }, true);
  document.addEventListener('change', e => {
    const s = e.target.closest('select[data-tm]'); if (!s) return; e.stopPropagation();
    if (s.dataset.tm === 'dayk') return personDlg(s.dataset.id, s.value);
    if (s.dataset.tm === 'assign') { const v = s.value, pid = s.dataset.p; s.value = ''; if (!v) return;
      if (v === '__new') return editDlg(null, pid);
      return run(s, async () => { await API.crewJobs(v, st.D.jobs.filter(j => j.crew_id === v).map(j => j.project_id).concat(pid)); await load(true); toast(t('pAssigned', { n: short(crew(v).name) })); });
    }
    if (s.dataset.tm === 'siterad') return run(s, () => saveSite(s.dataset.id, { site_radius: +s.value }));
  }, true);
  document.addEventListener('submit', e => {
    const f = e.target; if (!['tmform', 'tmpay', 'tmfix'].includes(f.id)) return;
    e.preventDefault(); e.stopPropagation();
    const fd = new FormData(f), btn = f.querySelector('[type=submit]');
    if (f.id === 'tmform') {
      const name = String(fd.get('name') || '').trim(); if (!name) { const n = f.querySelector('[name=name]'); n.setAttribute('aria-invalid', 'true'); n.focus(); return toast(t('nameReq')); }
      return run(btn, async () => {
        const row = { name, phone: String(fd.get('phone') || '').trim(), trade: String(fd.get('trade') || '').trim(), rate: Math.max(0, Math.min(999, +fd.get('rate') || 0)), lang: fd.get('lang') === 'en' ? 'en' : 'es' };
        let id = f.dataset.id;
        if (id) await API.update('crew', id, row); else id = (await API.insert('crew', row)).id;
        await API.crewJobs(id, fd.getAll('job'));
        await load(true); toast(t('saved')); editDlg(id);
      });
    }
    if (f.id === 'tmpay') return run(btn, async () => {
      await API.crewPay(f.dataset.id, dkey(new Date()), String(fd.get('m') || ''));
      close(); toast(t('paid')); await Promise.all([load(true), st.reload()]);
    });
    if (f.id === 'tmfix') return run(btn, async () => {
      const e0 = st.D.entries.find(x => x.id === f.dataset.id), base = new Date(e0.in_at);
      const at = v => { const [h, m] = String(v).split(':').map(Number), d = new Date(base); d.setHours(h, m, 0, 0); return d; };
      const a = at(fd.get('a')), b = at(fd.get('b')); if (b <= a) b.setDate(b.getDate() + 1);
      await API.update('time_entries', e0.id, { in_at: a.toISOString(), out_at: b.toISOString(), fixed: true, cut: false });
      close(); toast(t('fixedT')); await load(true); personDlg(e0.crew_id, dkey(a));
    });
  }, true);

  S.team = { view, mount, load, siteCard, projectCard, doneBy, navLabel: () => t('nav'), state: st };
})();
