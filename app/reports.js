/* GoldenTrack Pro - Reports, KPIs and Overhead calculator (inside the Finance tab, office only). */
const SOPS = [['New lead → site visit in 24 hrs → quote within 48 hrs', 'Nuevo prospecto → visita en 24 hrs → cotización en 48 hrs'], ['Follow up unanswered quotes every 3 days (max 3 attempts)', 'Seguimiento a cotizaciones sin respuesta cada 3 días (máx. 3 intentos)'], ['Collect the deposit before any job starts, no exceptions', 'Cobrar el depósito antes de iniciar, sin excepciones'], ['Send the final invoice the same day the job is completed', 'Factura final el mismo día que se completa el trabajo'], ['Photos: before, during and after every job', 'Fotos: antes, durante y después de cada trabajo'], ['Order materials at least 2 days before the start', 'Materiales ordenados mínimo 2 días antes de iniciar'], ['Minimum 20% markup on all jobs', 'Markup mínimo 20% en todos los proyectos'], ['Schedule a quote meeting before giving a price', 'Agendar reunión de cotización antes de dar precio']];
const OH_DEF = { truck: 0, insurance: 0, fuel: 0, phone: 0, tools: 0, marketing: 0, software: 0, other: 0, days: 22, hours: 9, margin: 25, crew: 3, labour: 1200 };
const OH_LAB = { truck: ['Truck payment', 'Pago de camión'], insurance: ['Insurance', 'Seguro'], fuel: ['Fuel', 'Combustible'], phone: ['Phone', 'Teléfono'], tools: ['Tools & equipment', 'Herramientas'], marketing: ['Marketing', 'Publicidad'], software: ['Software & apps', 'Software y apps'], other: ['Other', 'Otros'], days: ['Working days / month', 'Días de trabajo / mes'], hours: ['Hours / day', 'Horas por día'], margin: ['Desired profit margin %', 'Margen de ganancia deseado %'], crew: ['Crew size', 'Tamaño de cuadrilla'], labour: ['Daily labour cost (whole crew) $', 'Costo diario de mano de obra (cuadrilla) $'] };
const ls = { get: (k, d) => { try { const v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } }, set: (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { } } };

const dbPrefs = () => S.settings && Object.prototype.hasOwnProperty.call(S.settings, 'app_prefs');
function prefGet(k, d) { const p = dbPrefs() ? S.settings.app_prefs : null; if (p && p[k] !== undefined) return p[k]; return ls.get('gtp_' + k, d); }
function prefSet(k, v) {
  ls.set('gtp_' + k, v);
  if (!dbPrefs()) return;
  S.settings.app_prefs = { ...(S.settings.app_prefs || {}), [k]: v };
  clearTimeout(S._pt); S._pt = setTimeout(() => sb.from('company_settings').update({ app_prefs: S.settings.app_prefs }).eq('id', S.settings.id).then(r => { if (r.error) toast(r.error.message); }), 500);
}
function prefMigrate(k) { // si ya escribiste datos en este dispositivo y la base de datos está vacía, los sube
  if (!dbPrefs()) return; const p = S.settings.app_prefs || {}; if (p[k] !== undefined) return;
  const loc = ls.get('gtp_' + k, undefined); if (loc !== undefined) prefSet(k, loc);
}
const pn = x => { const m = String(x ?? '').trim().match(/^([\d.]+)\s*-\s*([\d.]+)$/); return m ? (Number(m[1]) + Number(m[2])) / 2 : Number(x); };
function finSeg() {
  const m = S.finMode || 'fin', b = (k, en, es) => `<button data-act="finmode" data-v="${k}" class="${m === k ? 'on' : ''}">${LL(en, es)}</button>`;
  return `<div class="seg" style="margin-bottom:12px;overflow-x:auto">${b('fin', 'Finance', 'Finanzas')}${b('rep', 'Reports', 'Reportes')}${b('kpi', 'KPIs', 'KPIs')}${b('oh', 'Overhead', 'Overhead')}</div>`;
}
function vFinance() {
  const m = S.finMode || 'fin';
  if (!S.biz) return shell(`<p class="boot">${t('loading')}</p>`, LL('Finance', 'Finanzas'));
  if (m === 'fin') return vFinBase().replace('<main>', '<main>' + finSeg());
  const body = m === 'rep' ? repBody() : m === 'kpi' ? kpiBody() : ohBody();
  return shell(finSeg() + body, LL('Finance', 'Finanzas'));
}

function repBody() {
  const es = S.lang === 'es', cy = String(new Date().getFullYear()), yr = S.bizYear === 'all' ? cy : S.bizYear, mon = MON[es ? 'es' : 'en'];
  const js = S.biz.jobs.filter(j => (j.date || '').startsWith(yr)), view = S.repView || 'month';
  const seg = `<div class="seg" style="margin-bottom:10px"><button data-act="repview" data-v="month" class="${view === 'month' ? 'on' : ''}">${LL('By month', 'Por mes')}</button><button data-act="repview" data-v="type" class="${view === 'type' ? 'on' : ''}">${LL('By job type', 'Por tipo')}</button></div>`;
  const ysel = `<select data-yr="1" style="width:auto;margin-bottom:10px">${[...new Set([cy, ...bizYears()])].sort().reverse().map(y => `<option ${yr === y ? 'selected' : ''}>${y}</option>`).join('')}</select>`;
  let body;
  if (view === 'month') {
    const data = mon.map((m, i) => { const mj = js.filter(j => j.date.slice(5, 7) === String(i + 1).padStart(2, '0')); return { m, n: mj.length, rev: mj.reduce((a, j) => a + j.quoted, 0), paid: mj.reduce((a, j) => a + j.paid, 0) }; });
    const mx = Math.max(...data.map(d => d.rev), 1);
    body = data.filter(d => d.n || d.rev).map(d => `<div class="card"><div class="row"><b class="grow">${d.m}</b><b style="color:var(--gold)">${money(d.rev)}</b></div><div style="height:6px;background:var(--panel2);border-radius:4px;margin:6px 0"><div style="height:6px;width:${Math.round(d.rev / mx * 100)}%;background:var(--gold);border-radius:4px"></div></div><div class="mute">${d.n} ${LL('jobs', 'obras')} · ${LL('Collected', 'Cobrado')} ${money(d.paid)}</div></div>`).join('') || `<p class="mute">${LL('No data for', 'Sin datos para')} ${yr}</p>`;
  } else {
    const by = {}; js.forEach(j => { const k = j.job_type || LL('Other', 'Otro'); (by[k] = by[k] || { n: 0, rev: 0, paid: 0 }); by[k].n++; by[k].rev += j.quoted; by[k].paid += j.paid; });
    const tot = js.reduce((a, j) => a + j.quoted, 0), rows = Object.entries(by).sort((a, b) => b[1].rev - a[1].rev);
    body = rows.length ? `<div class="card">${rows.map(([k, v]) => `<div class="row" style="margin-bottom:8px"><div class="grow"><b>${esc(k)}</b><div class="mute">${v.n} ${LL('jobs', 'obras')} · ${LL('Collected', 'Cobrado')} ${money(v.paid)}</div></div><div style="text-align:right"><b>${money(v.rev)}</b><div class="mute">${tot ? Math.round(v.rev / tot * 100) : 0}%</div></div></div>`).join('')}<div class="row" style="border-top:1px solid var(--line);padding-top:8px"><b class="grow">Total</b><b>${money(tot)}</b></div></div>` : `<p class="mute">${LL('No data for', 'Sin datos para')} ${yr}</p>`;
  }
  return `${ysel}${seg}${body}`;
}

function kpiBody() {
  prefMigrate('target');
  const es = S.lang === 'es', jobs = S.biz.jobs, qs = S.biz.quotes, n = jobs.length, rev = jobs.reduce((a, j) => a + j.quoted, 0), paid = jobs.reduce((a, j) => a + j.paid, 0);
  const sent = qs.filter(q => ['sent', 'signed'].includes(q.status)).length, signed = qs.filter(q => q.status === 'signed').length;
  const conv = sent ? Math.round(signed / sent * 100) : null, done = jobs.filter(j => ['done', 'invoiced'].includes(j.status)).length;
  const cy = String(new Date().getFullYear()), target = prefGet('target', 300000), yrev = jobs.filter(j => (j.date || '').startsWith(cy)).reduce((a, j) => a + j.quoted, 0);
  const openRem = (S.ag && S.ag.rems ? S.ag.rems : []).filter(r => !r.done).length;
  const kc = (name, val, sub, p) => `<div class="card"><div class="mute">${name}</div><div style="font-size:22px;font-weight:700;color:var(--gold)">${val}</div><div class="mute">${sub}</div>${p === null ? '' : `<div style="height:6px;background:var(--panel2);border-radius:4px;margin-top:6px"><div style="height:6px;width:${Math.min(100, p)}%;background:var(--gold);border-radius:4px"></div></div>`}</div>`;
  return `<div class="mcs" style="display:block">
    ${kc(LL('Quote conversion', 'Conversión de cotizaciones'), conv === null ? '—' : conv + '%', LL(`${signed} signed of ${sent} sent · target 70%`, `${signed} firmadas de ${sent} enviadas · meta 70%`), conv === null ? null : conv)}
    ${kc(LL('Average job value', 'Valor promedio por obra'), money(n ? rev / n : 0), `${n} ${LL('jobs', 'obras')}`, null)}
    ${kc(LL('Collection rate', 'Cobrado del total'), (rev ? Math.round(paid / rev * 100) : 0) + '%', `${money(paid)} ${LL('of', 'de')} ${money(rev)}`, rev ? Math.round(paid / rev * 100) : 0)}
    ${kc(LL('Jobs completed', 'Obras terminadas'), `${done}/${n}`, LL('done or invoiced', 'terminadas o facturadas'), n ? Math.round(done / n * 100) : 0)}
    ${kc(LL(`Annual target ${cy}`, `Meta anual ${cy}`), money(yrev), `${target ? Math.round(yrev / target * 100) : 0}% ${LL('of', 'de')} ${money(target)}`, target ? Math.round(yrev / target * 100) : 0)}
    <div class="card"><label>${LL('Annual target ($)', 'Meta anual ($)')}</label><input id="kpi_target" inputmode="decimal" value="${esc(target)}"><p class="mute">${LL('Saved for the whole office, on any device.', 'Se guarda para toda la oficina, en cualquier dispositivo.')}</p></div>
    ${kc(LL('Clients', 'Clientes'), S.biz.clients.length, `${openRem} ${LL('open reminders', 'recordatorios abiertos')}`, null)}</div>
    <div class="h2">${LL('Company standards', 'Estándares de la empresa')}</div><div class="card">${SOPS.map(s => `<div class="row" style="margin-bottom:8px"><span style="width:8px;height:8px;border-radius:50%;background:var(--gold);flex:none"></span><div class="grow">${LL(s[0], s[1])}</div></div>`).join('')}</div>`;
}

function ohCalc(v) {
  const total = ['truck', 'insurance', 'fuel', 'phone', 'tools', 'marketing', 'software', 'other'].reduce((a, k) => a + (pn(v[k]) || 0), 0);
  const days = pn(v.days) || 22, hours = pn(v.hours) || 9, margin = pn(v.margin) || 25, crew = pn(v.crew) || 3, lab = pn(v.labour) || 1200, wh = days * hours;
  const ohHr = total / wh, labHr = (lab * days) / wh / crew, base = ohHr + labHr, rate = base * (1 + margin / 100);
  return { total, ohHr, base, rate, rateDay: rate * hours, minJob: total * (1 + margin / 100) / days, margin, crew };
}
function ohOut() {
  const r = ohCalc({ ...OH_DEF, ...prefGet('oh', {}) }), c = (l, v, cls = '') => `<div class="mc"><div class="mc-l">${l}</div><div class="mc-v ${cls}">${money(v)}</div></div>`;
  return `<div class="mcs">${c(LL('Monthly overhead', 'Overhead mensual'), r.total, 'bad')}${c(LL('Overhead per hour', 'Overhead por hora'), r.ohHr)}${c(LL('Base cost / hr (with labour)', 'Costo base/hora (con mano de obra)'), r.base)}${c(LL('Min rate / hour', 'Tarifa mínima/hora'), r.rate, 'gold')}${c(LL('Min rate / day', 'Tarifa mínima/día'), r.rateDay, 'gold')}${c(LL('Min profitable job / day', 'Trabajo mínimo rentable/día'), r.minJob, 'ok')}</div>
    <p class="mute">${LL(`To cover all fixed costs and earn ${r.margin}% profit, bill at least ${money(r.rateDay)} per working day with a crew of ${r.crew}.`, `Para cubrir tus gastos fijos y ganar ${r.margin}%, necesitas facturar mínimo ${money(r.rateDay)} por día de trabajo con una cuadrilla de ${r.crew}.`)}</p>`;
}
function ohBody() {
  prefMigrate('oh');
  const v = { ...OH_DEF, ...prefGet('oh', {}) }, es = S.lang === 'es';
  return `<p class="mute">${LL('Enter your monthly fixed costs to learn the minimum you must bill. This helps you choose your markup. Saved for the whole office, on any device.', 'Escribe tus gastos fijos mensuales para saber cuánto necesitas facturar como mínimo. Te ayuda a escoger tu markup. Se guarda para toda la oficina, en cualquier dispositivo.')}</p>
    <div class="card"><div class="row wrap">${Object.keys(OH_DEF).map(k => `<div class="grow" style="min-width:140px"><label>${OH_LAB[k][es ? 1 : 0]}</label><input data-oh="${k}" inputmode="decimal" value="${esc(v[k] ?? OH_DEF[k])}"></div>`).join('')}</div></div><div id="oh_out">${ohOut()}</div>`;
}
document.addEventListener('input', e => {
  const el = e.target;
  if (el.dataset && el.dataset.oh) { const v = { ...OH_DEF, ...prefGet('oh', {}) }; v[el.dataset.oh] = el.value; prefSet('oh', v); const o = document.getElementById('oh_out'); if (o) o.innerHTML = ohOut(); }
});
document.addEventListener('change', e => { if (e.target.id === 'kpi_target') { prefSet('target', Number(e.target.value) || 0); render(); } });
document.addEventListener('click', e => {
  const el = e.target.closest('[data-act]'); if (!el) return;
  if (el.dataset.act === 'finmode') { S.finMode = el.dataset.v; render(); }
  if (el.dataset.act === 'repview') { S.repView = el.dataset.v; render(); }
});
