/* GoldenTrack Pro - customer quote page (no login). Only reads/signs ONE quote via its secret token. */
const SUPA_URL = 'https://vzpwepljgcaynahehbqj.supabase.co';
const SUPA_KEY = 'sb_publishable_5cgguwvCuXcbdUlKjfxp4A_L_YpTnM6';
const sb = window.__sb || supabase.createClient(SUPA_URL, SUPA_KEY, { auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false } });
const TOKEN = new URLSearchParams(location.search).get('t') || '';
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const nl = s => esc(s).replace(/\n/g, '<br>');
const money = n => new Intl.NumberFormat('en-CA', { style: 'currency', currency: 'CAD' }).format(Number(n) || 0);
const fillYears = (txt, y) => String(txt || '').replace(/\[2\/3\]/g, String(y));
const L = {
  en: { estimate: 'ESTIMATE', prepared: 'Prepared for', num: 'Estimate #', date: 'Date', po: 'PO #', tax: 'Business / Tax #', sub: 'Subtotal', hst: 'HST (13%)', total: 'Total', pay: 'Payment Schedule', warranty: 'Warranty', disc: 'Disclosure', years: 'years', plus: '+ HST',
    acceptTitle: 'Accept this estimate', name: 'Type your full name', agree: 'I have read this estimate and agree to the services, price and conditions described in it.', accept: 'Accept and sign', print: 'Save / print PDF',
    signedOn: 'Accepted and signed by', on: 'on', thanks: 'Thank you! Golden Hill Construction has been notified.', outdated: 'This estimate was replaced by a newer version. Please ask Golden Hill Construction for the updated link.', notfound: 'This link is not valid or has expired.', nameErr: 'Please type your full name.', agreeErr: 'Please check the box to accept.', fail: 'Something went wrong. Please try again.' },
  es: { estimate: 'COTIZACIÓN', prepared: 'Preparado para', num: 'Cotización #', date: 'Fecha', po: 'PO #', tax: 'Negocio / Tax #', sub: 'Subtotal', hst: 'HST (13%)', total: 'Total', pay: 'Calendario de pagos', warranty: 'Garantía', disc: 'Disclosure', years: 'años', plus: '+ HST',
    acceptTitle: 'Aceptar esta cotización', name: 'Escribe tu nombre completo', agree: 'He leído esta cotización y acepto los servicios, el precio y las condiciones descritas.', accept: 'Aceptar y firmar', print: 'Guardar / imprimir PDF',
    signedOn: 'Aceptada y firmada por', on: 'el', thanks: '¡Gracias! Golden Hill Construction fue notificada.', outdated: 'Esta cotización fue reemplazada por una versión nueva. Pide el enlace actualizado a Golden Hill Construction.', notfound: 'Este enlace no es válido o venció.', nameErr: 'Escribe tu nombre completo.', agreeErr: 'Marca la casilla para aceptar.', fail: 'Algo salió mal. Intenta de nuevo.' }
};
let DATA = null, lang = 'en';
const root = document.getElementById('app');

function view() {
  const c = DATA.content, co = DATA.company || {}, T = L[lang];
  const prof = c.include_profile ? c.profile : '';
  const items = (c.items || []).map(i => `<section class="it"><div class="ih"><h3>${esc(i.title)}</h3><div class="pr">${money(i.price)} ${T.plus}</div></div>
    ${i.approach ? `<p><b>${esc(i.approach)}</b></p>` : ''}<p>${nl(i.scope)}</p>${i.specs ? `<p>${nl(i.specs)}</p>` : ''}${i.exclusions ? `<p>${nl(i.exclusions)}</p>` : ''}
    ${i.warranty_text ? `<p><b>${T.warranty} (${esc(i.years)} ${T.years}):</b> ${nl(fillYears(i.warranty_text, i.years))}</p>` : ''}
    ${i.disclosures ? `<p><b>${T.disc}:</b> ${nl(i.disclosures)}</p>` : ''}</section>`).join('');
  const tt = c.totals || {}, pays = c.payments || [];
  const signed = DATA.signed_at;
  let box = '';
  if (DATA.outdated) box = `<div class="warn">${T.outdated}</div>`;
  else if (signed) box = `<div class="ok"><b>✔ ${T.signedOn} ${esc(DATA.signer_name)}</b> ${T.on} ${new Date(signed).toLocaleDateString(lang === 'es' ? 'es-CA' : 'en-CA', { dateStyle: 'long' })}.${DATA.justSigned ? `<br>${T.thanks}` : ''}</div>`;
  else box = `<div class="sign noprint"><h3>${T.acceptTitle}</h3><label>${T.name}</label><input type="text" id="nm" autocomplete="name">
    <label class="chk"><input type="checkbox" id="ag"> <span>${T.agree}</span></label><button id="go">${T.accept}</button><div class="err" id="er"></div></div>`;
  root.innerHTML = `${c.lang === 'es' || c.lang === 'en' ? `<div class="lang noprint"><a data-l="en">English</a> · <a data-l="es">Español</a></div>` : ''}
  ${DATA.outdated ? box : ''}
  <div class="top"><div><h1>${T.estimate}</h1><table class="meta"><tr><td>${T.num}</td><td><b>${esc(c.number)}</b></td></tr><tr><td>${T.date}</td><td>${esc(c.issue_date)}</td></tr>${c.po ? `<tr><td>${T.po}</td><td>${esc(c.po)}</td></tr>` : ''}<tr><td>${T.tax}</td><td>${esc(co.tax_number || '')}</td></tr></table></div>
  <div class="co"><b>${esc(co.name || '')}</b><br>${esc(co.address || '')}<br>${esc(co.phone || '')}<br>${esc(co.email || '')}<br>${esc(co.website || '')}</div></div>
  <p><b>${T.prepared}</b><br>${esc(c.client?.name)}<br>${esc(c.site_address)}</p>
  ${prof ? `<section class="it"><p>${nl(prof)}</p></section>` : ''}${items}
  <table class="t"><tr><td>${T.sub}</td><td class="r">${money(tt.sub)}</td></tr><tr><td>${T.hst}</td><td class="r">${money(tt.hst)}</td></tr><tr class="tot"><td>${T.total}</td><td class="r">${money(tt.total)}</td></tr></table>
  ${pays.length ? `<h3 style="margin-top:20px">${T.pay}</h3><table class="t">${pays.map(p => `<tr><td>${esc(p.label)} (${esc(p.pct)}%)</td><td class="r">${money(p.amount)}</td></tr>`).join('')}</table>` : ''}
  ${c.clauses ? `<p style="margin-top:20px;font-size:13px">${nl(c.clauses)}</p>` : ''}
  ${DATA.outdated ? '' : box}
  <button class="sec noprint" id="pr">${T.print}</button>`;
  root.querySelectorAll('[data-l]').forEach(a => a.onclick = () => { lang = a.dataset.l; view(); });
  document.getElementById('pr').onclick = () => window.print();
  const go = document.getElementById('go');
  if (go) go.onclick = async () => {
    const nm = document.getElementById('nm').value.trim(), er = document.getElementById('er');
    if (nm.length < 3) { er.textContent = T.nameErr; return; }
    if (!document.getElementById('ag').checked) { er.textContent = T.agreeErr; return; }
    go.disabled = true;
    const { data, error } = await sb.rpc('sign_quote', { p_token: TOKEN, p_name: nm });
    if (error || !data?.ok) { go.disabled = false; er.textContent = data?.error === 'outdated' ? T.outdated : T.fail; return; }
    await load(true);
  };
}
async function load(justSigned) {
  const { data, error } = await sb.rpc('public_quote', { p_token: TOKEN });
  if (error || !data) { root.innerHTML = `<p>${L[lang].notfound}</p>`; return; }
  DATA = data; DATA.justSigned = !!justSigned;
  if (!justSigned) lang = data.content?.lang === 'es' ? 'es' : 'en';
  document.title = `${L[lang].estimate} ${data.content?.number || ''}`;
  view();
}
load();
