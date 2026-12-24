/* GoldenTrack Pro - Dashboard, Clients and Finance (office only). Data: projects + project_finance (office-only table) + clients + quotes. */
const ST = ['quoted', 'approved', 'in_progress', 'done', 'invoiced'];
const ST_NAME = { quoted: ['Quoted', 'Cotizado'], approved: ['Approved', 'Aprobado'], in_progress: ['In progress', 'En proceso'], done: ['Done', 'Terminado'], invoiced: ['Invoiced', 'Facturado'] };
const stName = s => (ST_NAME[s] || [s, s])[S.lang === 'es' ? 1 : 0];
const MON = { en: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'], es: ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'] };
const LL = (a, b) => S.lang === 'es' ? b : a;

async function loadBiz() {
  const [pr, fin, cl, qs] = await Promise.all([
    must(sb.from('projects').select('id,name,job_type,status,client_id,client_name,start_date,created_at,site_address').order('created_at', { ascending: false })),
    must(sb.from('project_finance').select('project_id,quoted,paid,followup')),
    must(sb.from('clients').select('*').order('name')),
    must(sb.from('quotes').select('id,number,status,total,issue_date,client_name').order('number', { ascending: false }))
  ]);
  const fm = {}; fin.forEach(f => fm[f.project_id] = f);
  S.biz = { jobs: pr.map(p => ({ ...p, quoted: Number((fm[p.id] || {}).quoted) || 0, paid: Number((fm[p.id] || {}).paid) || 0, followup: (fm[p.id] || {}).followup || null, date: p.start_date || (p.created_at || '').slice(0, 10) })), clients: cl, quotes: qs };
  if (!S.bizYear) S.bizYear = 'all';
}
const bizJobs = () => (S.biz.jobs || []).filter(j => S.bizYear === 'all' || (j.date || '').startsWith(S.bizYear));
const bizYears = () => [...new Set((S.biz.jobs || []).map(j => (j.date || '').slice(0, 4)).filter(Boolean))].sort().reverse();
const mc = (label, val, cls = '', sub = '') => `<div class="mc"><div class="mc-l">${label}</div><div class="mc-v ${cls}">${val}</div>${sub ? `<div class="mc-s">${sub}</div>` : ''}</div>`;
const yearSel = () => `<select data-yr="1" style="width:auto;margin-bottom:10px"><option value="all" ${S.bizYear === 'all' ? 'selected' : ''}>${LL('All time', 'Todo el tiempo')}</option>${bizYears().map(y => `<option ${S.bizYear === y ? 'selected' : ''}>${y}</option>`).join('')}</select>`;
const jobRow = j => `<div class="card click" data-act="job" data-v="${j.id}"><div class="row"><div class="grow"><h3>${esc(j.name)}</h3><div class="mute">${esc(j.site_address || j.client_name || '')}</div></div><div style="text-align:right"><b>${money(j.quoted)}</b><div class="mute">${LL('Balance', 'Pendiente')} ${money(j.quoted - j.paid)}</div></div></div></div>`;

function vDash() {
  if (!S.biz) return shell(`<p class="boot">${t('loading')}</p>`, LL('Dashboard', 'Resumen'));
  const js = bizJobs(), rev = js.reduce((a, j) => a + j.quoted, 0), paid = js.reduce((a, j) => a + j.paid, 0);
  const active = js.filter(j => ['approved', 'in_progress'].includes(j.status)).length;
  const pendingQ = S.biz.quotes.filter(q => ['draft', 'sent'].includes(q.status)).length;
  const yr = S.bizYear === 'all' ? String(new Date().getFullYear()) : S.bizYear, mon = MON[S.lang === 'es' ? 'es' : 'en'], cm = new Date().getMonth();
  const mrev = mon.map((m, i) => S.biz.jobs.filter(j => (j.date || '').startsWith(`${yr}-${String(i + 1).padStart(2, '0')}`)).reduce((a, j) => a + j.quoted, 0));
  const mx = Math.max(...mrev, 1);
  const chart = `<div style="display:flex;align-items:flex-end;gap:4px;height:70px">${mrev.map((v, i) => `<div style="flex:1;text-align:center"><div style="height:${Math.max(3, Math.round(v / mx * 56))}px;background:${i === cm && yr === String(new Date().getFullYear()) ? 'var(--gold)' : 'var(--goldd)'};border-radius:3px 3px 0 0" title="${money(v)}"></div><div class="mute" style="font-size:10px">${mon[i][0]}</div></div>`).join('')}</div>`;
  const td = new Date().toISOString().slice(0, 10), in7 = new Date(Date.now() + 7 * 864e5).toISOString().slice(0, 10);
  const fu = S.biz.jobs.filter(j => j.followup && j.followup <= in7 && (j.quoted - j.paid > 0 || j.status === 'quoted')).sort((a, b) => a.followup.localeCompare(b.followup));
  const recent = js.slice(0, 6).map(j => `<div class="card"><div class="row"><div class="grow click" data-act="job" data-v="${j.id}"><h3>${esc(j.name)}</h3><div class="mute">${money(j.quoted)}</div></div><select data-qs="${j.id}" style="width:auto">${ST.map(s => `<option value="${s}" ${j.status === s ? 'selected' : ''}>${stName(s)}</option>`).join('')}</select></div></div>`).join('') || `<p class="mute">${t('nojobs')}</p>`;
  return shell(`${yearSel()}
    <div class="mcs">${mc(LL('Active jobs', 'Obras activas'), active, 'gold', `${pendingQ} ${LL('quotes pending', 'cotiz. pendientes')}`)}${mc(LL('Collected', 'Cobrado'), money(paid), 'ok', `${LL('of', 'de')} ${money(rev)}`)}${mc(LL('Outstanding', 'Por cobrar'), money(rev - paid), 'bad')}${mc(LL('Total quoted', 'Total cotizado'), money(rev))}</div>
    <div class="h2">${LL('Quoted by month', 'Cotizado por mes')} ${yr}</div><div class="card">${chart}</div>
    ${(() => { const A = S.ag || { events: [], rems: [] }, tds = todayStr(), te = A.events.filter(e => e.event_date === tds), ur = A.rems.filter(r => !r.done && r.priority === 'urgent').slice(0, 3); return `<div class="h2">${LL('Today', 'Hoy')}</div>${te.map(evLine).join('') || `<p class="mute">${LL('No events today.', 'Sin eventos hoy.')}</p>`}${ur.length ? `<div class="h2">${LL('Urgent reminders', 'Recordatorios urgentes')}</div>${ur.map(remLine).join('')}` : ''}`; })()}
    <div class="h2">${LL('Follow-ups (next 7 days)', 'Seguimientos (próx. 7 días)')}</div>${fu.map(j => `<div class="card click" data-act="job" data-v="${j.id}"><div class="row"><div class="grow"><b>${esc(j.name)}</b><div class="mute">${esc(j.client_name || '')}</div></div><span class="tag ${j.followup < td ? 'off' : 'gold'}">${esc(j.followup)}</span></div></div>`).join('') || `<p class="mute">${LL('Nothing due.', 'Nada pendiente.')}</p>`}
    <div class="h2">${LL('Recent jobs', 'Obras recientes')}</div>${recent}`, LL('Dashboard', 'Resumen'));
}

function vFinance() {
  if (!S.biz) return shell(`<p class="boot">${t('loading')}</p>`, LL('Finance', 'Finanzas'));
  const js = bizJobs(), rev = js.reduce((a, j) => a + j.quoted, 0), paid = js.reduce((a, j) => a + j.paid, 0), n = js.length;
  const byType = {}; js.forEach(j => { const k = j.job_type || LL('Other', 'Otro'); byType[k] = (byType[k] || 0) + j.quoted; });
  const bars = Object.entries(byType).sort((a, b) => b[1] - a[1]).map(([k, v]) => { const p = rev ? Math.round(v / rev * 100) : 0; return `<div style="margin-bottom:10px"><div class="row"><div class="grow">${esc(k)}</div><div class="mute">${money(v)} (${p}%)</div></div><div style="height:6px;background:var(--panel2);border-radius:4px"><div style="height:6px;width:${p}%;background:var(--gold);border-radius:4px"></div></div></div>`; }).join('') || `<p class="mute">${LL('No data', 'Sin datos')}</p>`;
  const out = js.filter(j => j.quoted - j.paid > 0 && j.status !== 'quoted').sort((a, b) => (b.quoted - b.paid) - (a.quoted - a.paid));
  return shell(`${yearSel()}
    <div class="mcs">${mc(LL('Revenue', 'Ingresos'), money(rev))}${mc(LL('Collected', 'Cobrado'), money(paid), 'ok', rev ? Math.round(paid / rev * 100) + '%' : '')}${mc(LL('Outstanding', 'Por cobrar'), money(rev - paid), 'bad')}${mc(LL('Avg job value', 'Valor promedio'), money(n ? rev / n : 0), '', `${n} ${LL('jobs', 'obras')}`)}</div>
    <p class="mute">${LL('Real costs and profit appear here once job costs are tracked (next step: cost control).', 'Los costos reales y la ganancia aparecerán aquí cuando registremos costos por obra (siguiente paso: control de costos).')}</p>
    <div class="h2">${LL('Revenue by job type', 'Ingresos por tipo de trabajo')}</div><div class="card">${bars}</div>
    <div class="h2">${LL('Outstanding invoices', 'Facturas pendientes de cobro')}</div>${out.map(j => `<div class="card click" data-act="job" data-v="${j.id}"><div class="row"><div class="grow"><b>${esc(j.name)}</b><div class="mute">${stName(j.status)}${j.followup ? ' · ' + esc(j.followup) : ''}</div></div><b class="bad-t">${money(j.quoted - j.paid)}</b></div></div>`).join('') || `<p class="mute">${LL('No outstanding invoices.', 'Sin facturas pendientes.')}</p>`}`, LL('Finance', 'Finanzas'));
}

function vClients() {
  if (!S.biz) return shell(`<p class="boot">${t('loading')}</p>`, LL('Clients', 'Clientes'));
  const q = (S.cq || '').toLowerCase();
  const list = S.biz.clients.filter(c => !q || [c.name, c.phone, c.email, c.address].some(x => (x || '').toLowerCase().includes(q))).map(c => {
    const js = S.biz.jobs.filter(j => j.client_id === c.id), tot = js.reduce((a, j) => a + j.quoted, 0);
    const ini = (c.name || '?').split(' ').map(w => w[0] || '').join('').slice(0, 2).toUpperCase();
    return `<div class="card click" data-act="client" data-v="${c.id}"><div class="row"><div class="av">${esc(ini)}</div><div class="grow"><h3>${esc(c.name)}</h3><div class="mute">${esc([c.phone, c.email].filter(Boolean).join(' · '))}</div></div><div style="text-align:right"><b>${money(tot)}</b><div class="mute">${js.length} ${LL('jobs', 'obras')}</div></div></div></div>`;
  }).join('') || `<p class="mute">${LL('No clients found.', 'Sin clientes.')}</p>`;
  return shell(`<div class="row"><input id="cq" type="search" class="grow" placeholder="${LL('Search clients', 'Buscar clientes')}" value="${esc(S.cq || '')}" autocomplete="off"><button class="btn sm" data-act="newclient">+ ${LL('New', 'Nuevo')}</button></div><div class="sp"></div>${list}`, LL('Clients', 'Clientes'));
}

function vClient() {
  const c = S.client, js = c.id ? S.biz.jobs.filter(j => j.client_id === c.id) : [], ph = (c.phone || '').replace(/\D/g, '');
  const act = c.id ? `<div class="row wrap" style="margin:8px 0">${ph ? `<a class="btn sec sm" href="tel:${esc(c.phone)}">📞 ${LL('Call', 'Llamar')}</a><a class="btn sec sm" target="_blank" rel="noopener" href="https://wa.me/${ph.length === 10 ? '1' + ph : ph}">💬 WhatsApp</a>` : ''}${c.email ? `<a class="btn sec sm" href="mailto:${esc(c.email)}">✉️ Email</a>` : ''}</div>` : '';
  return shell(`<div class="h2"><button class="btn sec sm" data-act="backclients">←</button><div class="grow">${esc(c.name || LL('New client', 'Cliente nuevo'))}</div></div>${act}
    <div class="card"><label>${LL('Name', 'Nombre')}</label><input id="cl_n" value="${esc(c.name || '')}"><label>${t('phone')}</label><input id="cl_p" inputmode="tel" value="${esc(c.phone || '')}"><label>Email</label><input id="cl_e" type="email" value="${esc(c.email || '')}"><label>${LL('Address', 'Dirección')}</label><input id="cl_a" value="${esc(c.address || '')}"><label>${LL('Source', 'Origen')}</label><input id="cl_s" value="${esc(c.source || '')}"><div class="sp"></div><button class="btn" data-act="saveclient">${t('save')}</button></div>
    ${js.length ? `<div class="h2">${LL('Jobs', 'Obras')}</div>${js.map(jobRow).join('')}` : ''}`, LL('Clients', 'Clientes'));
}

async function openBizTab(v) { if (['dash', 'fin', 'clients', 'agenda'].includes(v)) await loadBiz(); if (v === 'dash' || v === 'agenda') await loadAgenda(); }
async function saveClientForm() {
  const g = x => document.getElementById(x).value.trim(), c = S.client;
  if (!g('cl_n')) { toast(LL('Enter a name', 'Escribe un nombre')); return; }
  const row = { name: g('cl_n'), phone: g('cl_p') || null, email: g('cl_e') || null, address: g('cl_a') || null, source: g('cl_s') || null };
  if (c.id) { await must(sb.from('clients').update(row).eq('id', c.id)); await must(sb.from('projects').update({ client_name: row.name }).eq('client_id', c.id)); }
  else await must(sb.from('clients').insert({ ...row, company_id: S.profile.company_id }));
  await loadBiz(); S.client = null; S.view = null; render(); toast(t('saved'));
}
async function quickStatus(id, st) {
  await must(sb.from('projects').update({ status: st }).eq('id', id));
  const j = S.biz.jobs.find(x => x.id === id); if (j) j.status = st; toast(t('saved'));
}
