/* GoldenTrack Pro v0.1 - internal app for Golden Hill. No build step. */
const SUPA_URL = 'https://vzpwepljgcaynahehbqj.supabase.co';
const SUPA_KEY = 'sb_publishable_5cgguwvCuXcbdUlKjfxp4A_L_YpTnM6';
const sb = window.__sb || supabase.createClient(SUPA_URL, SUPA_KEY, {
  auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true }
});

/* ---------- i18n ---------- */
const T = {
  en: {
    email: 'Email', password: 'Password', signin: 'Sign in', signout: 'Sign out', forgot: 'Forgot password?',
    resetSent: 'Check your email for the reset link.', setpw: 'Choose your password', setpwBtn: 'Save password', pwHint: 'At least 10 characters.',
    jobs: 'Jobs', quotes: 'Quotes', templates: 'Templates', team: 'Team', more: 'Settings',
    search: 'Search by address or client name', nojobs: 'No jobs found.', client: 'Client', address: 'Address',
    work: 'Work to do', reports: 'Daily reports', addReport: 'Add daily report', process: 'Work done today (process)', notes: 'Notes',
    save: 'Save', saved: 'Saved', cancel: 'Cancel', back: 'Back', del: 'Delete', edit: 'Edit', add: 'Add', close: 'Close',
    newQuote: 'New quote', quoteNo: 'Quote #', po: 'PO #', phone: 'Phone', lang: 'Quote language', services: 'Services', addService: '+ Add service',
    pickService: 'Pick a service', materials: 'Materials included', labour: 'Labour only', price: 'Price', warranty: 'Warranty (years)',
    scope: 'Work includes', specs: 'Materials / provisions', approach: 'Type', exclusions: 'Not included', disclosure: 'Disclosure', warrantyText: 'Warranty text',
    subtotal: 'Subtotal', hst: 'HST 13%', total: 'Total', payments: 'Payment schedule', preset: 'Preset', clauses: 'Payment terms', profile: 'About Golden Hill (shows at the start)',
    includeProfile: 'Include "About Golden Hill"', preview: 'Preview / PDF', markSent: 'Mark as sent (saves a copy)', status: 'Status',
    jobInfo: 'Job details', jobAddr: 'Job address', quotedAmt: 'Quoted (before tax)', paidAmt: 'Collected', balance: 'Balance', followupDate: 'Follow-up date', saveInfo: 'Save details', finOnly: 'Only the office sees amounts.', materials: 'Materials', labour: 'Labour', equip: 'Equipment', days: 'Days on site', otherCosts: 'Other costs ($)', totalCost: 'Total cost', realMargin: 'Margin on price', subtotal2: '', makeQuote: 'Create quote with this calculation', quoteReady: 'Quote created: add client and review the price', calc: 'Calculator', jobType: 'Job type', areaSqft: 'Area (sqft)', markup: 'Markup', clientPrice: 'Suggested price (+HST)', plusHst: 'Total with HST', calcEnter: 'Enter the area above.', priceList: 'Supplier price list', priceHint: 'Change a price and it is used by the calculator right away. Prices exclude HST.', sendQuote: 'Send to client', copyLink: 'Copy link', waBtn: 'WhatsApp', mailBtn: 'Email', linkReady: 'Link for the client (they can read and sign online)', needSent: 'Save first: use "Mark as sent" to create the link.', copied: 'Link copied', signedBy: 'Signed by', draft: 'draft', sent: 'sent', signed: 'signed', declined: 'declined', expired: 'expired', viewed: 'viewed',
    active: 'Active', inactive: 'Removed', deactivate: 'Remove access', reactivate: 'Restore access', confirmDeact: 'Remove access for this person? They will lose access immediately. Their reports stay in the history.',
    addMember: 'Add invited person', fullName: 'Full name', role: 'Role', members: 'Crew on this job', assign: 'Assign',
    newTemplate: 'New template', duplicate: 'Duplicate', variant: 'Version', service: 'Service', name: 'Name', defaultYears: 'Default warranty (years)', activeT: 'Active',
    companyText: 'Company text', loading: 'Loading…', noItems: 'Nothing here yet.', priceHidden: '', crewNote: 'Crew view: no prices.',
    installTip: 'Install: iPhone → Share → Add to Home Screen. Android → ⋮ → Install app.', noES: 'No Spanish version of this template yet; using English.',
    addPart: '+ Add payment', client_name: 'Client name', site: 'Job address', notFound: 'Not found', total_paid: 'Amount',
    sendCrew: 'Work list updated for the crew', roleNames: { owner: 'Owner', admin: 'Admin', crew_leader: 'Crew leader', lead_hand: 'Lead hand', helper: 'Helper' }
  },
  es: {
    email: 'Correo', password: 'Contraseña', signin: 'Entrar', signout: 'Salir', forgot: '¿Olvidaste tu contraseña?',
    resetSent: 'Revisa tu correo, te enviamos el enlace.', setpw: 'Elige tu contraseña', setpwBtn: 'Guardar contraseña', pwHint: 'Mínimo 10 caracteres.',
    jobs: 'Obras', quotes: 'Cotizaciones', templates: 'Plantillas', team: 'Equipo', more: 'Ajustes',
    search: 'Buscar por dirección o nombre del cliente', nojobs: 'No se encontraron obras.', client: 'Cliente', address: 'Dirección',
    work: 'Trabajo a realizar', reports: 'Reportes del día', addReport: 'Agregar reporte del día', process: 'Trabajo realizado hoy (proceso)', notes: 'Notas',
    save: 'Guardar', saved: 'Guardado', cancel: 'Cancelar', back: 'Atrás', del: 'Borrar', edit: 'Editar', add: 'Agregar', close: 'Cerrar',
    newQuote: 'Nueva cotización', quoteNo: 'Cotización #', po: 'PO #', phone: 'Teléfono', lang: 'Idioma de la cotización', services: 'Servicios', addService: '+ Agregar servicio',
    pickService: 'Elige un servicio', materials: 'Material incluido', labour: 'Solo mano de obra', price: 'Precio', warranty: 'Garantía (años)',
    scope: 'El trabajo incluye', specs: 'Materiales / provisiones', approach: 'Tipo', exclusions: 'No incluido', disclosure: 'Disclosure', warrantyText: 'Texto de garantía',
    subtotal: 'Subtotal', hst: 'HST 13%', total: 'Total', payments: 'Calendario de pagos', preset: 'Plantilla de pagos', clauses: 'Términos de pago', profile: 'Sobre Golden Hill (va al inicio)',
    includeProfile: 'Incluir "Sobre Golden Hill"', preview: 'Vista previa / PDF', markSent: 'Marcar como enviada (guarda copia)', status: 'Estado',
    jobInfo: 'Datos del trabajo', jobAddr: 'Dirección del trabajo', quotedAmt: 'Cotizado (antes de impuesto)', paidAmt: 'Cobrado', balance: 'Pendiente', followupDate: 'Fecha de seguimiento', saveInfo: 'Guardar datos', finOnly: 'Solo la oficina ve los montos.', materials: 'Materiales', labour: 'Mano de obra', equip: 'Equipo', days: 'Días en obra', otherCosts: 'Otros costos ($)', totalCost: 'Costo total', realMargin: 'Margen sobre el precio', makeQuote: 'Crear cotización con este cálculo', quoteReady: 'Cotización creada: agrega el cliente y revisa el precio', calc: 'Calculador', jobType: 'Tipo de trabajo', areaSqft: 'Área (sqft)', markup: 'Markup', clientPrice: 'Precio sugerido (+HST)', plusHst: 'Total con HST', calcEnter: 'Escribe el área arriba.', priceList: 'Lista de precios de proveedores', priceHint: 'Cambia un precio y el calculador lo usa de inmediato. Los precios no incluyen HST.', sendQuote: 'Enviar al cliente', copyLink: 'Copiar enlace', waBtn: 'WhatsApp', mailBtn: 'Correo', linkReady: 'Enlace para el cliente (puede leer y firmar en línea)', needSent: 'Primero usa "Marcar como enviada" para crear el enlace.', copied: 'Enlace copiado', signedBy: 'Firmada por', draft: 'borrador', sent: 'enviada', signed: 'firmada', declined: 'rechazada', expired: 'vencida', viewed: 'vista',
    active: 'Activo', inactive: 'Retirado', deactivate: 'Retirar acceso', reactivate: 'Restaurar acceso', confirmDeact: '¿Retirar el acceso a esta persona? Lo pierde de inmediato. Sus reportes se quedan en el historial.',
    addMember: 'Agregar persona invitada', fullName: 'Nombre completo', role: 'Rol', members: 'Equipo en esta obra', assign: 'Asignar',
    newTemplate: 'Nueva plantilla', duplicate: 'Duplicar', variant: 'Versión', service: 'Servicio', name: 'Nombre', defaultYears: 'Garantía por defecto (años)', activeT: 'Activa',
    companyText: 'Textos de la empresa', loading: 'Cargando…', noItems: 'Todavía no hay nada.', priceHidden: '', crewNote: 'Vista del equipo: sin precios.',
    installTip: 'Instalar: iPhone → Compartir → Agregar a pantalla de inicio. Android → ⋮ → Instalar app.', noES: 'Esta plantilla aún no tiene versión en español; se usa la de inglés.',
    addPart: '+ Agregar pago', client_name: 'Nombre del cliente', site: 'Dirección de la obra', notFound: 'No encontrado', total_paid: 'Monto',
    sendCrew: 'Lista de trabajo actualizada para el equipo', roleNames: { owner: 'Dueño', admin: 'Admin', crew_leader: 'Jefe de cuadrilla', lead_hand: 'Lead hand', helper: 'Ayudante' }
  }
};
/* labels used inside the printed quote (follow quote language, not app language) */
const QL = {
  en: { estimate: 'ESTIMATE', prepared: 'Prepared for', num: 'Estimate #', date: 'Date', po: 'PO #', tax: 'Business / Tax #', sub: 'Subtotal', hst: 'HST (13%)', total: 'Total', pay: 'Payment Schedule', warranty: 'Warranty', disc: 'Disclosure', years: 'years', sign: 'By signing this document, the customer agrees to the services and conditions outlined in this document.', signed: 'Signed on', plus: '+ HST', excl: 'Not included' },
  es: { estimate: 'COTIZACIÓN', prepared: 'Preparado para', num: 'Cotización #', date: 'Fecha', po: 'PO #', tax: 'Negocio / Tax #', sub: 'Subtotal', hst: 'HST (13%)', total: 'Total', pay: 'Calendario de pagos', warranty: 'Garantía', disc: 'Disclosure', years: 'años', sign: 'Al firmar este documento, el cliente acepta los servicios y condiciones descritos en este documento.', signed: 'Firmado el', plus: '+ HST', excl: 'No incluido' }
};

/* ---------- state ---------- */
const S = {
  user: null, profile: null, company: null, lang: localStorage.getItem('gtp_lang') || 'es',
  tab: 'jobs', view: null, loading: true, needPassword: /type=(invite|recovery)/.test(location.hash),
  jobs: [], q: '', job: null, quotes: [], draft: null, templates: [], settings: null, team: [], tpl: null, modal: null, err: ''
};
const t = k => (T[S.lang][k] ?? T.en[k] ?? k);
const isOffice = () => ['owner', 'admin'].includes(S.profile?.role);
const isOwner = () => S.profile?.role === 'owner';
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const money = n => new Intl.NumberFormat('en-CA', { style: 'currency', currency: 'CAD' }).format(Number(n) || 0);
const num = v => { const n = parseFloat(String(v).replace(/[^0-9.\-]/g, '')); return isNaN(n) ? 0 : n; };
function toast(msg) { const el = document.getElementById('toast'); el.textContent = msg; el.classList.add('show'); setTimeout(() => el.classList.remove('show'), 2600); }
const app = () => document.getElementById('app');

/* ---------- data helpers ---------- */
async function must(p) { const r = await p; if (r.error) throw new Error(r.error.message); return r.data; }
async function loadProfile() {
  const { data: { user } } = await sb.auth.getUser();
  S.user = user;
  if (!user) { S.profile = null; return; }
  const p = await sb.from('profiles').select('*').eq('id', user.id).maybeSingle();
  S.profile = p.data;
  if (S.profile) {
    S.lang = localStorage.getItem('gtp_lang') || S.profile.language || 'es';
    const c = await sb.from('companies').select('*').eq('id', S.profile.company_id).maybeSingle();
    S.company = c.data;
  }
}
async function searchJobs() {
  S.jobs = await must(sb.rpc('search_projects', { q: S.q || '' }));
}
async function openJob(id) {
  const j = (await must(sb.from('projects').select('*').eq('id', id).limit(1)))[0];
  const work = await must(sb.from('work_items').select('*').eq('project_id', id).order('sort'));
  const reports = await must(sb.from('daily_reports').select('*').eq('project_id', id).order('report_date', { ascending: false }).limit(30));
  let members = [], allProfiles = [];
  if (isOffice()) {
    members = await must(sb.from('project_members').select('user_id').eq('project_id', id));
    allProfiles = await must(sb.from('profiles').select('id,full_name,role,active').eq('active', true));
  }
  let fin = null;
  if (isOffice()) fin = (await must(sb.from('project_finance').select('*').eq('project_id', id).limit(1)))[0] || { quoted: 0, paid: 0, followup: null };
  const photos = await loadReportPhotos(reports);
  S.job = { ...j, work, reports, photos, members: members.map(m => m.user_id), allProfiles, fin };
  S.view = 'job'; render();
}

/* ---------- quote model ---------- */
function blankQuote() {
  const presets = S.settings?.payment_presets || [];
  return {
    id: null, number: null, lang: 'en', status: 'draft', client_id: null, client_name: '', client_phone: '', client_email: '', site_address: '', po_number: '',
    project_id: null, include_profile: true, items: [], parts: JSON.parse(JSON.stringify(presets[0]?.parts || [])),
    clauses: S.settings?.payment_clauses_en || '', issue_date: new Date().toISOString().slice(0, 10)
  };
}
function totals(d) {
  const sub = d.items.reduce((a, i) => a + num(i.price), 0);
  const hst = Math.round(sub * 13) / 100;
  return { sub, hst, total: Math.round((sub + hst) * 100) / 100 };
}
function schedule(d) {
  const tot = totals(d).total; let acc = 0;
  return d.parts.map((p, i) => {
    const last = i === d.parts.length - 1;
    const amt = last ? Math.round((tot - acc) * 100) / 100 : Math.round(tot * num(p.pct)) / 100;
    acc += amt; return { ...p, amount: amt };
  });
}
function templateFor(key, variant, lang) {
  const hit = (l) => S.templates.find(x => x.service_key === key && x.variant === variant && x.lang === l && x.active);
  return hit(lang) || hit('en') || S.templates.find(x => x.service_key === key && x.variant === variant);
}
function itemFromTemplate(tp, d) {
  const hasLang = S.templates.some(x => x.service_key === tp.service_key && x.variant === tp.variant && x.lang === d.lang);
  if (d.lang !== 'en' && !hasLang) toast(t('noES'));
  return {
    service_key: tp.service_key, variant: tp.variant,
    title: tp.name + ' — ' + (tp.variant === 'labour' ? (d.lang === 'es' ? 'Solo mano de obra' : 'Labour only') : (d.lang === 'es' ? 'Material incluido' : 'Materials included')),
    price: '', years: tp.default_warranty_years || 2, scope: tp.scope || '', specs: tp.specs || '', approach: tp.approach || '',
    exclusions: tp.exclusions || '', disclosures: tp.disclosures || '', warranty_text: tp.warranty_text || ''
  };
}
async function openQuote(id) {
  if (!S.templates.length) await loadTemplates();
  if (!S.settings) await loadSettings();
  if (!id) {
    const d = blankQuote();
    d.number = await must(sb.rpc('next_quote_number'));
    S.draft = d;
  } else {
    const q = (await must(sb.from('quotes').select('*').eq('id', id).limit(1)))[0];
    const items = await must(sb.from('quote_items').select('*').eq('quote_id', id).order('sort'));
    let c = {};
    if (q.client_id) c = (await must(sb.from('clients').select('*').eq('id', q.client_id).limit(1)))[0] || {};
    S.draft = {
      id: q.id, number: q.number, lang: q.lang, status: q.status, client_id: q.client_id, client_name: q.client_name || c.name || '', client_phone: c.phone || '', client_email: c.email || '',
      site_address: q.site_address || '', po_number: q.po_number || '', project_id: q.project_id, include_profile: q.include_profile,
      parts: q.payment_schedule || [], clauses: q.payment_clauses || '', issue_date: q.issue_date,
      items: items.map(i => ({ id: i.id, service_key: i.service_key, variant: i.variant, title: i.title, price: i.price, years: i.warranty_years || 2, scope: i.scope || '', specs: i.specs || '', approach: i.approach || '', exclusions: i.exclusions || '', disclosures: i.note || '', warranty_text: i.warranty_text || '', est_cost: i.est_cost ?? null }))
    };
  }
  S.sendInfo = null; if (id) await loadSendInfo();
  S.view = 'quote'; render();
}
async function saveQuote(silent) {
  const d = S.draft, co = S.profile.company_id;
  if (!d.client_name.trim()) throw new Error(t('client_name') + ' ?');
  let client_id = d.client_id;
  const cl = { company_id: co, name: d.client_name.trim(), phone: d.client_phone || null, email: d.client_email || null };
  if (client_id) await must(sb.from('clients').update({ name: cl.name, phone: cl.phone, email: cl.email }).eq('id', client_id));
  else client_id = (await must(sb.from('clients').insert(cl).select('id')))[0].id;
  let project_id = d.project_id;
  const pj = { company_id: co, client_id, name: d.site_address || d.client_name, site_address: d.site_address || null };
  if (project_id) await must(sb.from('projects').update({ client_id, name: pj.name, site_address: pj.site_address }).eq('id', project_id));
  else project_id = (await must(sb.from('projects').insert({ ...pj, status: 'quoted' }).select('id')))[0].id;
  const tt = totals(d);
  const row = {
    company_id: co, number: Number(d.number), project_id, client_id, po_number: d.po_number || null, style: 'detailed', lang: d.lang, include_profile: d.include_profile,
    hst_rate: 13, payment_schedule: d.parts, payment_clauses: d.clauses, client_name: d.client_name.trim(), site_address: d.site_address || null, issue_date: d.issue_date
  };
  let qid = d.id;
  if (qid) await must(sb.from('quotes').update(row).eq('id', qid));
  else { row.created_by = S.user.id; qid = (await must(sb.from('quotes').insert(row).select('id')))[0].id; }
  await must(sb.from('quote_items').delete().eq('quote_id', qid));
  if (d.items.length) await must(sb.from('quote_items').insert(d.items.map((i, n) => ({
    company_id: co, quote_id: qid, sort: n, title: i.title, scope: i.scope, specs: i.specs, approach: i.approach, exclusions: i.exclusions, note: i.disclosures,
    warranty_years: Number(i.years), warranty_text: i.warranty_text, price: num(i.price), service_key: i.service_key, variant: i.variant, est_cost: i.est_cost ?? null
  }))));
  // crew work list: titles + scope only, never prices
  await must(sb.from('work_items').delete().eq('project_id', project_id));
  if (d.items.length) await must(sb.from('work_items').insert(d.items.map((i, n) => ({ company_id: co, project_id, sort: n, title: i.title, scope: i.scope + (i.specs ? '\n' + i.specs : '') }))));
  d.id = qid; d.client_id = client_id; d.project_id = project_id;
  if (!silent) toast(t('saved'));
  return qid;
}
async function markSent() {
  const qid = await saveQuote(true);
  const d = S.draft, tt = totals(d);
  const prev = await must(sb.from('quote_snapshots').select('version').eq('quote_id', qid).order('version', { ascending: false }).limit(1));
  const content = { number: d.number, lang: d.lang, client: { name: d.client_name, phone: d.client_phone, email: d.client_email }, site_address: d.site_address, po: d.po_number, issue_date: d.issue_date, items: d.items, totals: tt, payments: schedule(d), clauses: d.clauses, include_profile: d.include_profile, profile: d.lang === 'es' ? S.settings?.profile_es || S.settings?.profile_en : S.settings?.profile_en };
  const snap = await must(sb.from('quote_snapshots').insert({ company_id: S.profile.company_id, quote_id: qid, version: (prev[0]?.version || 0) + 1, content, sent_by: S.user.id }).select('token,version'));
  S.sendInfo = { token: snap[0].token };
  await must(sb.from('quotes').update({ status: 'sent' }).eq('id', qid));
  d.status = 'sent'; toast(t('saved')); render();
}
const QURL = tok => location.origin + location.pathname.replace(/[^/]*$/, '') + 'q.html?t=' + tok;
async function loadSendInfo() {
  const d = S.draft; S.sendInfo = null;
  if (!d?.id) return;
  const r = await must(sb.from('quote_snapshots').select('token,version,signed_at,signer_name,viewed_at').eq('quote_id', d.id).order('version', { ascending: false }).limit(1));
  if (r[0]) S.sendInfo = { token: r[0].token, signed_at: r[0].signed_at, signer: r[0].signer_name, viewed_at: r[0].viewed_at };
}
function sendMsg() {
  const d = S.draft, url = QURL(S.sendInfo.token), co = S.company?.name || 'Golden Hill Construction';
  const es = d.lang === 'es';
  const body = es ? `Hola ${d.client_name || ''}, aquí está tu cotización #${d.number} de ${co}. Puedes verla y aceptarla en línea aquí: ${url}` : `Hi ${d.client_name || ''}, here is your estimate #${d.number} from ${co}. You can review and accept it online here: ${url}`;
  return { body, subject: (es ? 'Cotización #' : 'Estimate #') + d.number + ' - ' + co };
}
function sendWA() {
  let p = String(S.draft.client_phone || '').replace(/\D/g, ''); if (p.length === 10) p = '1' + p;
  window.open('https://wa.me/' + p + '?text=' + encodeURIComponent(sendMsg().body), '_blank');
}
function sendMail() { const m = sendMsg(); location.href = 'mailto:' + encodeURIComponent(S.draft.client_email || '') + '?subject=' + encodeURIComponent(m.subject) + '&body=' + encodeURIComponent(m.body); }
async function copyLink() { const u = QURL(S.sendInfo.token); try { await navigator.clipboard.writeText(u); toast(t('copied')); } catch { prompt('', u); } }
async function loadQuotes() { S.quotes = await must(sb.from('quotes').select('id,number,client_name,site_address,total,status,issue_date,lang').order('number', { ascending: false }).limit(100)); }
async function loadTemplates() { S.templates = await must(sb.from('job_templates').select('*').order('sort').order('variant')); }
async function loadSettings() { S.settings = (await must(sb.from('company_settings').select('*').limit(1)))[0] || null; }
async function loadTeam() { S.team = await must(sb.from('profiles').select('*').order('created_at')); }

/* ---------- printable quote ---------- */
function fillYears(txt, y) { return String(txt || '').replace(/\[2\/3\]/g, String(y)); }
function nl(s) { return esc(s).replace(/\n/g, '<br>'); }
function quoteHTML(d) {
  const L = QL[d.lang] || QL.en, c = S.company || {}, tt = totals(d), sch = schedule(d);
  const prof = d.include_profile ? (d.lang === 'es' ? (S.settings?.profile_es || S.settings?.profile_en) : S.settings?.profile_en) : '';
  const items = d.items.map(i => `
    <section class="it"><div class="ih"><h3>${esc(i.title)}</h3><div class="pr">${money(num(i.price))} ${L.plus}</div></div>
      ${i.approach ? `<p><b>${esc(i.approach)}</b></p>` : ''}
      <p>${nl(i.scope)}</p>${i.specs ? `<p>${nl(i.specs)}</p>` : ''}${i.exclusions ? `<p>${nl(i.exclusions)}</p>` : ''}
      ${i.warranty_text ? `<p><b>${L.warranty} (${i.years} ${L.years}):</b> ${nl(fillYears(i.warranty_text, i.years))}</p>` : ''}
      ${i.disclosures ? `<p><b>${L.disc}:</b> ${nl(i.disclosures)}</p>` : ''}</section>`).join('');
  return `<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${L.estimate} ${d.number}</title><style>
  body{font:14px/1.45 Arial,Helvetica,sans-serif;color:#111;margin:0;padding:24px;max-width:820px;margin:auto}
  h1{font-size:28px;margin:0;letter-spacing:2px} h3{margin:0;font-size:15px} .top{display:flex;justify-content:space-between;gap:20px;border-bottom:3px solid #ffd60a;padding-bottom:12px;margin-bottom:16px}
  .co{font-size:12px;text-align:right} .meta td{padding:2px 10px 2px 0;vertical-align:top} .it{border-bottom:1px solid #ddd;padding:12px 0;page-break-inside:avoid}
  .ih{display:flex;justify-content:space-between;gap:12px} .pr{font-weight:700;white-space:nowrap} p{margin:6px 0}
  table.t{width:100%;border-collapse:collapse;margin-top:10px} .t td{padding:6px 0;border-bottom:1px solid #eee} .r{text-align:right}
  .tot td{font-weight:700;font-size:16px;border-top:2px solid #111} .sig{display:flex;gap:30px;margin-top:40px} .sig div{flex:1;border-top:1px solid #111;padding-top:6px;font-size:12px}
  .bar{position:sticky;top:0;background:#111;color:#fff;padding:10px;display:flex;gap:10px;justify-content:center;margin:-24px -24px 20px} .bar button{padding:10px 18px;font-size:15px;border-radius:8px;border:0;background:#ffd60a;font-weight:700}
  @media print{.bar{display:none} body{padding:0}}</style></head><body>
  <div class="bar"><button onclick="window.print()">PDF / Print</button></div>
  <div class="top"><div><h1>${L.estimate}</h1><table class="meta"><tr><td>${L.num}</td><td><b>${esc(d.number)}</b></td></tr><tr><td>${L.date}</td><td>${esc(d.issue_date)}</td></tr>${d.po_number ? `<tr><td>${L.po}</td><td>${esc(d.po_number)}</td></tr>` : ''}<tr><td>${L.tax}</td><td>${esc(c.tax_number || '')}</td></tr></table></div>
  <div class="co"><b>${esc(c.name || '')}</b><br>${esc(c.address || '')}<br>${esc(c.phone || '')}<br>${esc(c.email || '')}<br>${esc(c.website || '')}</div></div>
  <p><b>${L.prepared}</b><br>${esc(d.client_name)}<br>${esc(d.site_address)}<br>${esc(d.client_phone)} ${esc(d.client_email)}</p>
  ${prof ? `<section class="it"><p>${nl(prof)}</p></section>` : ''}${items}
  <table class="t"><tr><td>${L.sub}</td><td class="r">${money(tt.sub)}</td></tr><tr><td>${L.hst}</td><td class="r">${money(tt.hst)}</td></tr><tr class="tot"><td>${L.total}</td><td class="r">${money(tt.total)}</td></tr></table>
  ${sch.length ? `<h3 style="margin-top:20px">${L.pay}</h3><table class="t">${sch.map(p => `<tr><td>${esc(p.label)} (${num(p.pct)}%)</td><td class="r">${money(p.amount)}</td></tr>`).join('')}</table>` : ''}
  ${d.clauses ? `<p style="margin-top:20px;font-size:12px">${nl(d.clauses)}</p>` : ''}
  <p style="margin-top:20px">${L.sign}</p>
  <div class="sig"><div>${esc(c.name || '')} — ${L.signed}: ____/____/______</div><div>${esc(d.client_name)} — ${L.signed}: ____/____/______</div></div></body></html>`;
}
function openPreview() {
  const w = window.open('', '_blank');
  if (!w) { toast('Allow pop-ups'); return; }
  w.document.open(); w.document.write(quoteHTML(S.draft)); w.document.close();
}

/* ---------- views ---------- */
function shell(inner, title) {
  const tabs = isOffice() ? [['dash', '📊', LL('Dashboard', 'Resumen')], ['agenda', '📅', LL('Agenda', 'Agenda')], ['jobs', '🏗️', t('jobs')]] : [['jobs', '🏗️', t('jobs')]];
  if (isOffice()) tabs.push(['quotes', '🧾', t('quotes')], ['calc', '🧮', t('calc')], ['clients', '👤', LL('Clients', 'Clientes')], ['fin', '💰', LL('Finance', 'Finanzas')], ['templates', '📋', t('templates')]);
  tabs.push(['team', '👥', t('team')]);
  return `<header class="top"><div class="logo">GT</div><h1>${esc(title || 'GoldenTrack Pro')}</h1>
    <div class="seg"><button data-act="lang" data-v="es" class="${S.lang === 'es' ? 'on' : ''}">ES</button><button data-act="lang" data-v="en" class="${S.lang === 'en' ? 'on' : ''}">EN</button></div></header>
    <main>${inner}</main>
    <nav class="tabs">${tabs.map(([k, i, l]) => `<button data-act="tab" data-v="${k}" class="${S.tab === k ? 'on' : ''}"><span class="i">${i}</span>${l}</button>`).join('')}</nav>`;
}
function vLogin() {
  const pw = S.needPassword && S.user;
  return `<div class="login"><div class="logo">GT</div><h1>GoldenTrack Pro</h1>
  ${pw ? `<p class="mute">${t('setpw')}. ${t('pwHint')}</p><label>${t('password')}</label><input id="pw1" type="password" autocomplete="new-password"><div class="sp"></div><button class="btn" data-act="setpw" style="width:100%">${t('setpwBtn')}</button>`
        : `<label>${t('email')}</label><input id="em" type="email" autocomplete="username" inputmode="email"><label>${t('password')}</label><input id="pw" type="password" autocomplete="current-password"><div class="sp"></div>
  <button class="btn" data-act="login" style="width:100%">${t('signin')}</button><p><a href="#" data-act="forgot" style="color:var(--gold)">${t('forgot')}</a></p>`}
  <div class="err">${esc(S.err)}</div>
  <div class="seg" style="margin-top:20px"><button data-act="lang" data-v="es" class="${S.lang === 'es' ? 'on' : ''}">Español</button><button data-act="lang" data-v="en" class="${S.lang === 'en' ? 'on' : ''}">English</button></div>
  <p class="mute" style="margin-top:20px">${t('installTip')}</p></div>`;
}
function vJobs() {
  const cards = S.jobs.map(j => `<div class="card click" data-act="job" data-v="${j.id}"><h3>${esc(j.site_address || j.name)}</h3>
    <div class="mute">${esc(j.client_name || '')}</div><div class="sp"></div><span class="tag gold">${esc(j.status)}</span></div>`).join('');
  return shell(`<input id="q" type="search" placeholder="${t('search')}" value="${esc(S.q)}" autocomplete="off"><div class="sp"></div>${cards || `<p class="mute">${t('nojobs')}</p>`}`, t('jobs'));
}
function vJob() {
  const j = S.job;
  const work = j.work.map(w => `<div class="card"><h3>${esc(w.title)}</h3><div class="mute">${nl(w.scope)}</div></div>`).join('') || `<p class="mute">${t('noItems')}</p>`;
  const reps = j.reports.map(r => `<div class="card"><div class="mute">${esc(r.report_date)}</div><div>${nl(r.process_notes)}</div>${r.notes ? `<div class="mute">${nl(r.notes)}</div>` : ''}${photosHTML(r.id)}</div>`).join('') || `<p class="mute">${t('noItems')}</p>`;
  const crew = isOffice() ? `<div class="h2">${t('members')}</div><div class="card">${j.allProfiles.filter(p => !['owner', 'admin'].includes(p.role)).map(p => `<label style="display:flex;gap:10px;align-items:center;color:var(--text);margin:8px 0"><input type="checkbox" style="width:auto" data-act="member" data-v="${p.id}" ${j.members.includes(p.id) ? 'checked' : ''}>${esc(p.full_name)} <span class="tag">${esc(T[S.lang].roleNames[p.role] || p.role)}</span></label>`).join('')}</div>` : '';
  const info = isOffice() ? `<div class="h2">${t('jobInfo')}</div><div class="card"><label>${t('jobAddr')}</label><input id="jb_addr" value="${esc(j.site_address || '')}">
    <div class="row wrap"><div class="grow"><label>${t('quotedAmt')}</label><input id="jb_q" inputmode="decimal" value="${esc(j.fin.quoted || '')}"></div><div class="grow"><label>${t('paidAmt')}</label><input id="jb_p" inputmode="decimal" value="${esc(j.fin.paid || '')}"></div></div>
    <div class="sum"><span>${t('balance')}</span><b>${money(num(j.fin.quoted) * 1 - num(j.fin.paid))}</b></div>
    <label>${t('followupDate')}</label><input id="jb_f" type="date" value="${esc(j.fin.followup || '')}"><p class="mute">${t('finOnly')}</p><button class="btn" data-act="savejob">${t('saveInfo')}</button></div>` : '';
  return shell(`<div class="h2"><button class="btn sec sm" data-act="backjobs">←</button><div class="grow">${esc(j.site_address || j.name)}</div></div>
    <p class="mute">${esc(j.client_name || '')}</p>${!isOffice() ? `<p class="mute">${t('crewNote')}</p>` : ''}
    ${info}<div class="h2">${t('work')}</div>${work}${crew}
    <div class="h2">${t('reports')}</div>
    <div class="card"><label>${t('process')}</label><textarea id="r_proc"></textarea><label>${t('notes')}</label><textarea id="r_notes"></textarea><label>${LL('Photos', 'Fotos')}</label><input id="r_files" type="file" accept="image/*" multiple><div id="r_filesn" class="mute"></div><div class="sp"></div><button class="btn" data-act="addreport">${t('addReport')}</button></div>${reps}`, t('jobs'));
}
function vQuotes() {
  const rows = S.quotes.map(q => `<div class="card click" data-act="quote" data-v="${q.id}"><div class="row"><div class="grow"><h3>#${q.number} · ${esc(q.client_name || '')}</h3><div class="mute">${esc(q.site_address || '')}</div></div><div style="text-align:right"><b>${money(q.total)}</b><br><span class="tag gold">${t(q.status)}</span></div></div></div>`).join('');
  return shell(`<div class="h2"><div class="grow">${t('quotes')}</div><button class="btn sm" data-act="newquote">${t('newQuote')}</button></div>${rows || `<p class="mute">${t('noItems')}</p>`}`, t('quotes'));
}
function vQuote() {
  const d = S.draft, tt = totals(d), presets = S.settings?.payment_presets || [];
  const items = d.items.map((i, n) => `<div class="card" data-i="${n}">
    <div class="row"><div class="grow"><input data-b="items.${n}.title" value="${esc(i.title)}"></div><button class="btn dng sm" data-act="rmitem" data-v="${n}">✕</button></div>
    <div class="row wrap"><div class="grow"><label>${t('price')} (+HST)</label><input data-b="items.${n}.price" data-price="1" inputmode="decimal" placeholder="0.00" value="${esc(i.price)}"></div>
    <div><label>${t('warranty')}</label><select data-b="items.${n}.years">${[2, 3].map(y => `<option ${Number(i.years) === y ? 'selected' : ''}>${y}</option>`).join('')}</select></div></div>
    <details class="ed"><summary>${t('edit')}: ${t('scope')} / ${t('exclusions')} / ${t('disclosure')} / ${t('warrantyText')}</summary>
    <label>${t('approach')}</label><input data-b="items.${n}.approach" value="${esc(i.approach)}">
    <label>${t('scope')}</label><textarea data-b="items.${n}.scope">${esc(i.scope)}</textarea>
    <label>${t('specs')}</label><textarea data-b="items.${n}.specs">${esc(i.specs)}</textarea>
    <label>${t('exclusions')}</label><textarea data-b="items.${n}.exclusions">${esc(i.exclusions)}</textarea>
    <label>${t('warrantyText')} ([2/3] → ${i.years})</label><textarea data-b="items.${n}.warranty_text">${esc(i.warranty_text)}</textarea>
    <label>${t('disclosure')}</label><textarea data-b="items.${n}.disclosures">${esc(i.disclosures)}</textarea></details></div>`).join('');
  const parts = schedule(d).map((p, n) => `<div class="row" style="margin-bottom:8px"><input class="grow" data-b="parts.${n}.label" value="${esc(p.label)}"><input class="pct" data-b="parts.${n}.pct" data-pct="1" inputmode="decimal" value="${esc(p.pct)}"><span class="mute" id="amt_${n}" style="width:92px;text-align:right">${money(p.amount)}</span><button class="btn sec sm" data-act="rmpart" data-v="${n}">✕</button></div>`).join('');
  const pctSum = d.parts.reduce((a, p) => a + num(p.pct), 0);
  const si = S.sendInfo, sendCard = d.status === 'draft' && !si ? '' : `<div class="card"><div class="h2">${t('sendQuote')}</div>${si ? `<p class="mute" style="word-break:break-all">${t('linkReady')}<br>${esc(QURL(si.token))}</p>${si.signed_at ? `<p><span class="tag gold">${t('signedBy')}: ${esc(si.signer)}</span></p>` : ''}<div class="row wrap"><button class="btn" data-act="sendwa">${t('waBtn')}</button><button class="btn sec" data-act="sendmail">${t('mailBtn')}</button><button class="btn sec" data-act="copylink">${t('copyLink')}</button></div>` : `<p class="mute">${t('needSent')}</p><button class="btn sec sm" data-act="showlink">${t('sendQuote')}</button>`}</div>`;
  return shell(`<div class="h2"><button class="btn sec sm" data-act="backquotes">←</button><div class="grow">${t('quoteNo')}${esc(d.number)} <span class="tag gold">${t(d.status)}</span></div></div>
    <div class="card"><div class="row wrap"><div class="grow"><label>${t('quoteNo')}</label><input data-b="number" inputmode="numeric" value="${esc(d.number)}"></div><div class="grow"><label>${t('po')}</label><input data-b="po_number" value="${esc(d.po_number)}"></div></div>
      <label>${t('client_name')}</label><input data-b="client_name" value="${esc(d.client_name)}"><div class="row wrap"><div class="grow"><label>${t('phone')}</label><input data-b="client_phone" value="${esc(d.client_phone)}"></div><div class="grow"><label>${t('email')}</label><input data-b="client_email" value="${esc(d.client_email)}"></div></div>
      <label>${t('site')}</label><input data-b="site_address" value="${esc(d.site_address)}">
      <label>${t('lang')}</label><div class="seg"><button data-act="qlang" data-v="en" class="${d.lang === 'en' ? 'on' : ''}">English</button><button data-act="qlang" data-v="es" class="${d.lang === 'es' ? 'on' : ''}">Español</button></div>
      <label style="display:flex;gap:10px;align-items:center;color:var(--text)"><input type="checkbox" style="width:auto" data-act="incprof" ${d.include_profile ? 'checked' : ''}>${t('includeProfile')}</label></div>
    <div class="h2">${t('services')}</div>${items}<button class="btn sec" data-act="addsvc" style="width:100%">${t('addService')}</button>
    <div class="card" style="margin-top:14px"><div class="sum"><span>${t('subtotal')}</span><b id="sum_sub">${money(tt.sub)}</b></div><div class="sum"><span>${t('hst')}</span><b id="sum_hst">${money(tt.hst)}</b></div><div class="sum tot"><span>${t('total')}</span><span id="sum_tot">${money(tt.total)}</span></div></div>
    <div class="h2">${t('payments')}</div><div class="card"><label>${t('preset')}</label><select data-act="preset"><option value="">—</option>${presets.map(p => `<option value="${esc(p.key)}">${esc(p.label)}</option>`).join('')}</select><div class="sp"></div>${parts}
      <div class="row"><button class="btn sec sm" data-act="addpart">${t('addPart')}</button><span class="mute" id="pct_sum">${pctSum}%</span></div>
      <label>${t('clauses')}</label><textarea style="min-height:160px" data-b="clauses">${esc(d.clauses)}</textarea></div>
    <div class="row wrap"><button class="btn" data-act="savequote">${t('save')}</button><button class="btn sec" data-act="preview">${t('preview')}</button><button class="btn sec" data-act="marksent">${t('markSent')}</button></div>${sendCard}<div class="err">${esc(S.err)}</div>`, t('quotes'));
}
function vTemplates() {
  const keys = [...new Set(S.templates.map(x => x.service_key))];
  const rows = keys.map(k => {
    const list = S.templates.filter(x => x.service_key === k && x.lang === 'en');
    const nm = list[0]?.name || k;
    return `<div class="card"><h3>${esc(nm)}</h3><div class="row wrap" style="margin-top:8px">${S.templates.filter(x => x.service_key === k).map(x => `<button class="btn sec sm" data-act="edittpl" data-v="${x.id}">${x.variant === 'labour' ? t('labour') : t('materials')} · ${x.lang.toUpperCase()}${x.active ? '' : ' ✕'}</button>`).join('')}</div></div>`;
  }).join('');
  return shell(`<div class="h2"><div class="grow">${t('templates')}</div><button class="btn sm" data-act="newtpl">${t('newTemplate')}</button></div>
    <div class="card click" data-act="editsettings"><h3>${t('companyText')}</h3><div class="mute">${t('profile')} · ${t('clauses')}</div></div>${rows}`, t('templates'));
}
function vTpl() {
  const x = S.tpl;
  const f = (k, l, ta) => `<label>${l}</label>${ta ? `<textarea data-t="${k}">${esc(x[k])}</textarea>` : `<input data-t="${k}" value="${esc(x[k])}">`}`;
  return shell(`<div class="h2"><button class="btn sec sm" data-act="backtpl">←</button><div class="grow">${esc(x.name || t('newTemplate'))}</div></div><div class="card">
    ${f('name', t('name'))}${f('service_key', t('service') + ' (key)')}
    <div class="row wrap"><div class="grow"><label>${t('variant')}</label><select data-t="variant"><option value="materials" ${x.variant === 'materials' ? 'selected' : ''}>${t('materials')}</option><option value="labour" ${x.variant === 'labour' ? 'selected' : ''}>${t('labour')}</option></select></div>
    <div class="grow"><label>Lang</label><select data-t="lang"><option ${x.lang === 'en' ? 'selected' : ''}>en</option><option ${x.lang === 'es' ? 'selected' : ''}>es</option></select></div>
    <div class="grow"><label>${t('defaultYears')}</label><select data-t="default_warranty_years">${[2, 3].map(y => `<option ${Number(x.default_warranty_years) === y ? 'selected' : ''}>${y}</option>`).join('')}</select></div></div>
    ${f('approach', t('approach'))}${f('scope', t('scope'), 1)}${f('specs', t('specs'), 1)}${f('exclusions', t('exclusions'), 1)}${f('warranty_text', t('warrantyText'), 1)}${f('disclosures', t('disclosure'), 1)}
    <label style="display:flex;gap:10px;align-items:center;color:var(--text)"><input type="checkbox" style="width:auto" data-act="tplactive" ${x.active ? 'checked' : ''}>${t('activeT')}</label><div class="sp"></div>
    <div class="row wrap"><button class="btn" data-act="savetpl">${t('save')}</button>${x.id ? `<button class="btn sec" data-act="duptpl">${t('duplicate')}</button>` : ''}</div><div class="err">${esc(S.err)}</div></div>`, t('templates'));
}
function vSettings() {
  const s = S.settings || {};
  const f = (k, l) => `<label>${l}</label><textarea style="min-height:200px" data-s="${k}">${esc(s[k])}</textarea>`;
  return shell(`<div class="h2"><button class="btn sec sm" data-act="backtpl">←</button><div class="grow">${t('companyText')}</div></div><div class="card">${f('profile_en', t('profile') + ' · EN')}${f('profile_es', t('profile') + ' · ES')}${f('payment_clauses_en', t('clauses') + ' · EN')}${f('payment_clauses_es', t('clauses') + ' · ES')}
    <div class="sp"></div><button class="btn" data-act="savesettings">${t('save')}</button><div class="err">${esc(S.err)}</div></div>`, t('templates'));
}
function vTeam() {
  const rows = S.team.map(p => `<div class="card"><div class="row"><div class="grow"><h3>${esc(p.full_name)}</h3><div class="mute">${esc(T[S.lang].roleNames[p.role] || p.role)}</div></div><span class="tag ${p.active ? 'gold' : 'off'}">${p.active ? t('active') : t('inactive')}</span></div>
    ${isOwner() && p.id !== S.user.id ? `<div class="sp"></div>${p.active ? `<button class="btn dng sm" data-act="deact" data-v="${p.id}">${t('deactivate')}</button>` : `<button class="btn sec sm" data-act="react" data-v="${p.id}">${t('reactivate')}</button>`}` : ''}</div>`).join('');
  const add = isOwner() ? `<div class="h2">${t('addMember')}</div><div class="card"><label>${t('email')}</label><input id="m_em" type="email"><label>${t('fullName')}</label><input id="m_nm"><label>${t('role')}</label>
    <select id="m_rl">${['crew_leader', 'lead_hand', 'helper', 'admin'].map(r => `<option value="${r}">${T[S.lang].roleNames[r]}</option>`).join('')}</select><div class="sp"></div><button class="btn" data-act="addmember">${t('add')}</button><div class="err">${esc(S.err)}</div></div>` : '';
  return shell(`<div class="h2">${t('team')}</div>${rows}${add}<div class="sp"></div><button class="btn sec" data-act="logout">${t('signout')}</button><p class="mute">GoldenTrack Pro v0.1 · ${esc(S.profile?.full_name || '')}</p>`, t('team'));
}
function vModal() {
  if (S.modal !== 'svc') return '';
  const keys = [...new Set(S.templates.filter(x => x.active).map(x => x.service_key))];
  const rows = keys.map(k => {
    const nm = (S.templates.find(x => x.service_key === k && x.lang === 'en') || S.templates.find(x => x.service_key === k)).name;
    return `<div class="svc"><div class="grow"><b>${esc(nm)}</b></div><button class="btn sm" data-act="pick" data-k="${k}" data-v="materials">${t('materials')}</button><button class="btn sec sm" data-act="pick" data-k="${k}" data-v="labour">${t('labour')}</button></div>`;
  }).join('');
  return `<div class="modal" data-act="closemodal"><div class="sheet"><div class="h2"><div class="grow">${t('pickService')}</div><button class="btn sec sm" data-act="closemodal">${t('close')}</button></div>${rows}</div></div>`;
}

/* ---------- render + events ---------- */
function liveTotals() {
  const d = S.draft, tt = totals(d), set = (id, v) => { const n = document.getElementById(id); if (n) n.textContent = v; };
  set('sum_sub', money(tt.sub)); set('sum_hst', money(tt.hst)); set('sum_tot', money(tt.total));
  schedule(d).forEach((p, n) => set('amt_' + n, money(p.amount)));
  set('pct_sum', d.parts.reduce((a, p) => a + num(p.pct), 0) + '%');
}
function render() {
  const el = app();
  if (S.loading) { el.innerHTML = `<p class="boot">${t('loading')}</p>`; return; }
  if (!S.user || !S.profile || S.needPassword) {
    el.innerHTML = vLogin();
    if (S.user && !S.profile && !S.needPassword) el.querySelector('.login').insertAdjacentHTML('afterbegin', '<p class="err">Your account is not set up yet. Ask Jonathan.</p>');
    return;
  }
  let h = '';
  if (S.view === 'job') h = vJob();
  else if (S.view === 'quote') h = vQuote();
  else if (S.view === 'tpl') h = vTpl();
  else if (S.view === 'settings') h = vSettings();
  else if (S.view === 'prices') h = vPrices();
  else if (S.view === 'client') h = vClient();
  else if (S.view === 'event') h = vEvent();
  else if (S.view === 'rem') h = vRem();
  else h = { dash: vDash, agenda: vAgenda, jobs: vJobs, quotes: vQuotes, calc: vCalc, clients: vClients, fin: vFinance, templates: vTemplates, team: vTeam }[S.tab]();
  el.innerHTML = h + vModal();
}
async function guard(fn) { try { S.err = ''; await fn(); } catch (e) { S.err = e.message || String(e); toast(S.err); render(); } }
function setPath(obj, path, val) { const p = path.split('.'); let o = obj; for (let i = 0; i < p.length - 1; i++) o = o[p[i]]; o[p[p.length - 1]] = val; }

document.addEventListener('input', e => {
  const el = e.target;
  if (el.id === 'cq') { S.cq = el.value; clearTimeout(S._ct); S._ct = setTimeout(() => { const pos = el.selectionStart; render(); const n = document.getElementById('cq'); n.focus(); n.setSelectionRange(pos, pos); }, 200); return; }
  if (el.id === 'q') { S.q = el.value; clearTimeout(S._qt); S._qt = setTimeout(() => guard(async () => { await searchJobs(); const pos = el.selectionStart; render(); const n = document.getElementById('q'); n.focus(); n.setSelectionRange(pos, pos); }), 250); return; }
  if (el.dataset.l !== undefined && S.calc) { S.calc.lab[el.dataset.l] = el.value; liveCalc(); return; }
  if (el.dataset.c !== undefined && S.calc) { if (el.dataset.c === 'area') S.calc.area = el.value; else if (el.dataset.c === 'markup') S.calc.markup = el.value; else S.calc.inp[el.dataset.c] = el.value; liveCalc(); return; }
  if (el.dataset.b && S.draft) { setPath(S.draft, el.dataset.b, el.value); if (el.dataset.price || el.dataset.pct) liveTotals(); }
  if (el.dataset.t && S.tpl) setPath(S.tpl, el.dataset.t, el.value);
  if (el.dataset.s && S.settings) S.settings[el.dataset.s] = el.value;
});
document.addEventListener('change', e => {
  const el = e.target;
  if (el.dataset.b && el.tagName === 'SELECT' && S.draft) { setPath(S.draft, el.dataset.b, el.value); render(); }
  if (el.dataset.act === 'ctype') { calcInit(); S.calc.type = el.value; S.calc.inp = {}; render(); return; }
  if (el.dataset.pid) { guard(() => savePrice(el)); return; }
  if (el.dataset.qs) { guard(() => quickStatus(el.dataset.qs, el.value)); return; }
  if (el.dataset.yr) { S.bizYear = el.value; render(); return; }
  if (el.dataset.act === 'preset') { const p = (S.settings?.payment_presets || []).find(x => x.key === el.value); if (p) { S.draft.parts = JSON.parse(JSON.stringify(p.parts)); render(); } }
  if (el.dataset.act === 'incprof') { S.draft.include_profile = el.checked; }
  if (el.dataset.act === 'tplactive') { S.tpl.active = el.checked; }
  if (el.dataset.act === 'member') guard(async () => {
    const pid = S.job.id, uid = el.dataset.v;
    if (el.checked) await must(sb.from('project_members').insert({ project_id: pid, user_id: uid }));
    else await must(sb.from('project_members').delete().eq('project_id', pid).eq('user_id', uid));
    toast(t('saved'));
  });
});
document.addEventListener('click', e => {
  const el = e.target.closest('[data-act]'); if (!el) return;
  const a = el.dataset.act, v = el.dataset.v;
  if (['preset', 'incprof', 'tplactive', 'member'].includes(a)) return;
  if (a === 'closemodal' && el.classList.contains('modal') && e.target.closest('.sheet')) return;
  e.preventDefault();
  guard(async () => {
    if (await agendaAct(a, v)) return;
    switch (a) {
      case 'lang': S.lang = v; localStorage.setItem('gtp_lang', v); if (S.profile) sb.from('profiles').update({ language: v }).eq('id', S.user.id).then(() => { }); render(); break;
      case 'tab': S.tab = v; S.view = null; S.draft = null;
        if (v === 'jobs') await searchJobs(); if (v === 'quotes') await loadQuotes(); if (v === 'calc') await loadPrices(); if (v === 'templates') await loadTemplates(); if (v === 'team') await loadTeam(); await openBizTab(v);
        render(); break;
      case 'login': {
        const r = await sb.auth.signInWithPassword({ email: document.getElementById('em').value.trim(), password: document.getElementById('pw').value });
        if (r.error) { S.err = r.error.message; render(); return; }
        await boot(); break;
      }
      case 'forgot': {
        const em = document.getElementById('em').value.trim(); if (!em) { S.err = t('email') + '?'; render(); return; }
        const r = await sb.auth.resetPasswordForEmail(em, { redirectTo: location.origin + location.pathname });
        S.err = r.error ? r.error.message : t('resetSent'); render(); break;
      }
      case 'setpw': {
        const pw = document.getElementById('pw1').value; if (pw.length < 10) { S.err = t('pwHint'); render(); return; }
        const r = await sb.auth.updateUser({ password: pw }); if (r.error) { S.err = r.error.message; render(); return; }
        S.needPassword = false; history.replaceState(null, '', location.pathname); await boot(); break;
      }
      case 'logout': await sb.auth.signOut(); S.user = null; S.profile = null; render(); break;
      case 'job': await openJob(v); break;
      case 'backjobs': S.view = null; if (S.biz) await loadBiz(); render(); break;
      case 'client': S.client = S.biz.clients.find(c => c.id === v) || {}; S.view = 'client'; render(); break;
      case 'newclient': S.client = {}; S.view = 'client'; render(); break;
      case 'backclients': S.view = null; S.client = null; render(); break;
      case 'saveclient': await saveClientForm(); break;
      case 'addreport': {
        const p = document.getElementById('r_proc').value.trim(), n = document.getElementById('r_notes').value.trim(), files = [...document.getElementById('r_files').files]; if (!p && !n && !files.length) return;
        const rep = (await must(sb.from('daily_reports').insert({ company_id: S.profile.company_id, project_id: S.job.id, author_id: S.user.id, process_notes: p, notes: n }).select('id,project_id')))[0];
        if (files.length) { try { await uploadReportPhotos(rep, files); } catch (e) { toast(LL('Report saved, but a photo failed: ', 'Reporte guardado, pero falló una foto: ') + e.message); await openJob(S.job.id); break; } }
        toast(t('saved')); await openJob(S.job.id); break;
      }
      case 'delphoto': await deleteReportPhoto(v); break;
      case 'newquote': await openQuote(null); break;
      case 'quote': await openQuote(v); break;
      case 'backquotes': S.view = null; S.draft = null; await loadQuotes(); render(); break;
      case 'qlang': S.draft.lang = v; if (!S.draft.id && S.draft.items.length === 0) S.draft.clauses = (v === 'es' ? S.settings?.payment_clauses_es : S.settings?.payment_clauses_en) || S.draft.clauses; render(); break;
      case 'addsvc': S.modal = 'svc'; render(); break;
      case 'closemodal': S.modal = null; render(); break;
      case 'pick': { const tp = templateFor(el.dataset.k, v, S.draft.lang); if (tp) S.draft.items.push(itemFromTemplate(tp, S.draft)); S.modal = null; render(); break; }
      case 'rmitem': S.draft.items.splice(Number(v), 1); render(); break;
      case 'rmpart': S.draft.parts.splice(Number(v), 1); render(); break;
      case 'addpart': S.draft.parts.push({ label: 'Payment', pct: 0 }); render(); break;
      case 'savequote': await saveQuote(); render(); break;
      case 'preview': openPreview(); break;
      case 'marksent': await markSent(); break;
      case 'calc2quote': await calcToQuote(); break;
      case 'prices': if (!S.prices) await loadPrices(); S.view = 'prices'; render(); break;
      case 'backcalc': S.view = null; render(); break;
      case 'savejob': {
        const id = S.job.id, g = x => document.getElementById(x).value.trim();
        await must(sb.from('projects').update({ site_address: g('jb_addr') || null }).eq('id', id));
        await must(sb.from('project_finance').upsert({ project_id: id, company_id: S.profile.company_id, quoted: num(g('jb_q')), paid: num(g('jb_p')), followup: g('jb_f') || null }, { onConflict: 'project_id' }));
        toast(t('saved')); await openJob(id); break;
      }
      case 'showlink': await loadSendInfo(); render(); break;
      case 'sendwa': sendWA(); break;
      case 'sendmail': sendMail(); break;
      case 'copylink': await copyLink(); break;
      case 'newtpl': S.tpl = { id: null, name: '', service_key: '', variant: 'materials', lang: 'en', scope: '', specs: '', approach: '', exclusions: '', disclosures: '', warranty_text: '', default_warranty_years: 2, active: true }; S.view = 'tpl'; render(); break;
      case 'edittpl': S.tpl = { ...S.templates.find(x => x.id === v) }; S.view = 'tpl'; render(); break;
      case 'backtpl': S.view = null; await loadTemplates(); render(); break;
      case 'duptpl': S.tpl = { ...S.tpl, id: null, name: S.tpl.name + ' (copy)', service_key: S.tpl.service_key + '_copy' }; toast(t('duplicate')); render(); break;
      case 'savetpl': {
        const x = { ...S.tpl }; if (!x.name || !x.service_key) throw new Error(t('name') + ' / key ?');
        x.default_warranty_years = Number(x.default_warranty_years); x.job_type = x.service_key;
        if (x.id) { const id = x.id; delete x.id; delete x.created_at; await must(sb.from('job_templates').update(x).eq('id', id)); }
        else { x.company_id = S.profile.company_id; delete x.id; await must(sb.from('job_templates').insert(x)); }
        toast(t('saved')); await loadTemplates(); S.view = null; render(); break;
      }
      case 'editsettings': if (!S.settings) await loadSettings(); S.view = 'settings'; render(); break;
      case 'savesettings': { const s = S.settings, id = s.id; await must(sb.from('company_settings').update({ profile_en: s.profile_en, profile_es: s.profile_es, payment_clauses_en: s.payment_clauses_en, payment_clauses_es: s.payment_clauses_es, updated_at: new Date().toISOString() }).eq('id', id)); toast(t('saved')); break; }
      case 'deact': if (confirm(t('confirmDeact'))) { await must(sb.rpc('deactivate_user', { target: v })); await loadTeam(); render(); toast(t('saved')); } break;
      case 'react': await must(sb.rpc('reactivate_user', { target: v })); await loadTeam(); render(); toast(t('saved')); break;
      case 'addmember': {
        const em = document.getElementById('m_em').value, nm = document.getElementById('m_nm').value, rl = document.getElementById('m_rl').value;
        await must(sb.rpc('add_member', { p_email: em, p_name: nm, p_role: rl, p_lang: 'es' })); await loadTeam(); render(); toast(t('saved')); break;
      }
    }
  });
});

async function boot() {
  S.loading = true; render();
  await loadProfile();
  if (S.profile) {
    S.tab = isOffice() ? 'dash' : 'jobs'; S.view = null;
    if (isOffice()) await Promise.all([loadSettings(), loadTemplates(), loadBiz(), loadAgenda()]);
    await searchJobs();
  }
  S.loading = false; render();
}
sb.auth.onAuthStateChange(ev => { if (ev === 'PASSWORD_RECOVERY') { S.needPassword = true; } if (ev === 'SIGNED_OUT') { S.user = null; S.profile = null; render(); } });
if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => { });
boot();
