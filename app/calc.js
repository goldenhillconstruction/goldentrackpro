/* GoldenTrack Pro - Material calculator (office only). Prices come from the editable price_book table. */
const CALC_TYPES = {
  concrete: { en: 'Concrete slab / walkway', es: 'Concreto (losa / acera)', area: true },
  interlock: { en: 'Interlock / paving', es: 'Interlock / pavers', area: true },
  retaining: { en: 'Retaining wall', es: 'Muro de contención', area: false },
  excavation: { en: 'Excavation', es: 'Excavación', area: true },
  powerwash: { en: 'Power wash + seal', es: 'Lavado a presión + sellador', area: true },
  turf: { en: 'Synthetic turf', es: 'Pasto sintético', area: true },
  drainage: { en: 'Drainage', es: 'Drenaje', area: false },
  framing: { en: 'Framing / lumber', es: 'Madera y estructura', area: false },
  parging: { en: 'Parging', es: 'Pargeo', area: false }
};
const CALC_FIELDS = {
  concrete: [['depth', 'Depth (in)', 'Profundidad (pulg)', 4], ['base', 'Gravel base (in)', 'Base de grava (pulg)', 4], ['spec', 'Concrete spec', 'Tipo de concreto', 'c_f_32c2', 'concrete']],
  interlock: [['base', 'Compact base (in)', 'Base compactada (pulg)', 8], ['sand', 'Bedding sand (in)', 'Arena de cama (pulg)', 1], ['paver', 'Paver price ($/sqft)', 'Precio pavers ($/sqft)', 'o_paver', 'price']],
  retaining: [['lf', 'Length (ft)', 'Longitud (pies)', 20], ['ht', 'Height (ft)', 'Altura (pies)', 3], ['block', 'Block price ($/ea)', 'Precio bloque ($/u)', 'o_block', 'price']],
  excavation: [['depth', 'Depth (in)', 'Profundidad (pulg)', 12], ['load', 'Cost per load ($)', 'Costo por carga ($)', 'o_load', 'price']],
  powerwash: [['seal', 'Seal too? (1=yes, 0=no)', '¿Con sellador? (1=sí, 0=no)', 0]],
  turf: [['base', 'Gravel base (in)', 'Base de grava (pulg)', 4], ['infill', 'Infill (lb/sqft)', 'Infill (lb/sqft)', 1.5], ['seams', 'Seams (ft)', 'Costuras (ft)', 0], ['weed', 'Weed barrier (1/0)', 'Barrera de maleza (1/0)', 1]],
  drainage: [['lf', 'Length (ft)', 'Longitud (ft)', 50], ['sock', 'Filter sock (1/0)', 'Filter sock (1/0)', 1], ['basins', 'Catch basins (#)', 'Catch basins (#)', 1]],
  framing: [['s2x4', '2x4 (#)', '2x4 (#)', 0], ['s2x6', '2x6 (#)', '2x6 (#)', 0], ['s2x8', '2x8 (#)', '2x8 (#)', 0], ['ply34', 'Plywood 3/4" (sheets)', 'Plywood 3/4" (hojas)', 0], ['ply12', 'Plywood 1/2" (sheets)', 'Plywood 1/2" (hojas)', 0], ['rebar', 'Rebar #4 (bars)', 'Varilla #4 (barras)', 0], ['nails', 'Nails 10" (boxes)', 'Clavos 10" (cajas)', 0], ['pl', 'PL glue (tubes)', 'Pegamento PL (tubos)', 0], ['anchors', 'Anchor bolts (#)', 'Pernos ancla (#)', 0]],
  parging: [['lf', 'Length (ft)', 'Longitud (ft)', 30], ['ht', 'Height (ft)', 'Altura (ft)', 4], ['coats', 'Coats (#)', 'Capas (#)', 2]]
};
const CAT_NAMES = { labour: ['Labour rates', 'Tarifas de mano de obra'], equipment: ['Equipment rates', 'Tarifas de equipo'], concrete: ['Concrete', 'Concreto'], aggregates: ['Aggregates', 'Agregados'], supplies: ['Supplies', 'Suministros'], asphalt: ['Asphalt', 'Asfalto'], turf: ['Turf', 'Pasto sintético'], drainage: ['Drainage', 'Drenaje'], lumber: ['Lumber / framing', 'Madera / estructura'], finishing: ['Parging / finishing', 'Pargeo / acabados'], disposal: ['Disposal (bins, triaxle, trucks)', 'Disposal (bins, triaxle, camiones)'], other: ['HST, markup & other', 'HST, markup y otros'] };

const CALC_SERVICE = { concrete: 'svc03', interlock: 'svc06', retaining: 'svc08', excavation: 'svc02', turf: 'svc11' };
const LAB = [['n_leader', 'Crew leaders', 'Jefes de cuadrilla', 'w_leader'], ['n_lead', 'Lead hands', 'Lead hands', 'w_lead'], ['n_helper', 'Helpers', 'Ayudantes', 'w_helper']];
const EQP = [['d_exc', 'Excavator (days)', 'Excavadora (días)', 'e_exc'], ['d_skid', 'Skid steer (days)', 'Skid steer (días)', 'e_skid'], ['d_plate', 'Plate compactor (days)', 'Compactadora (días)', 'e_plate']];
const hf = () => (S.calc && S.calc.lab && S.calc.lab.hst === '0') ? 0 : priceOf('o_hst') / 100;
const eqPrice = base => priceOf(base + (S.calc.lab.own === '1' ? '_own' : '_rent'));
function priceOf(key) { const r = (S.prices || []).find(p => p.key === key); return r ? Number(r.price) : 0; }
function calcInit() { if (!S.calc) S.calc = { type: 'concrete', area: 0, inp: {}, markup: null, lab: {} }; if (!S.calc.lab) S.calc.lab = {}; }
function cIn(k, def) { const v = S.calc.inp[k]; return v === undefined || v === '' ? def : num(v); }
async function loadPrices() { S.prices = await must(sb.from('price_book').select('*').neq('active', false).order('sort')); }

/* Returns {rows:[{label,qty,unit,price,cost}], notes:[]} */
function calcRows() {
  const c = S.calc, es = S.lang === 'es', L = (a, b) => es ? b : a, area = num(c.area), sqm = area * 0.0929, rows = [], notes = [];
  const add = (en, esl, qty, unit, price) => rows.push({ label: L(en, esl), qty, unit, price, cost: qty * price * (1 + hf()), hst: hf() > 0 });
  switch (c.type) {
    case 'concrete': {
      const dep = cIn('depth', 4), base = cIn('base', 4), specKey = c.inp.spec || 'c_f_32c2';
      const m3 = sqm * (dep * 0.0254) * 1.07;
      if (!area) break;
      if (m3 < 1.5) { add('Concrete (7% waste) - Mr. Bin 25 MPa', 'Concreto (7% desperdicio) - Mr. Bin 25 MPa', m3, 'm³', priceOf('c_mrbin_25')); notes.push(L('Supplier: Mr. Bin (pour under 1.5 m³). Service fee $150 if under 4 m³ - check delivery fee.', 'Proveedor: Mr. Bin (menos de 1.5 m³). Cargo de servicio $150 si es menos de 4 m³ - revisa el cargo de entrega.')); }
      else { const sp = (S.prices || []).find(p => p.key === specKey); add(`Concrete (7% waste) - ${sp?.label || specKey}`, `Concreto (7% desperdicio) - ${sp?.label || specKey}`, m3, 'm³', priceOf(specKey)); add('Forest extra charge (delivery/fuel)', 'Forest cargo extra (entrega/combustible)', m3, 'm³', priceOf('c_f_surcharge')); notes.push(L('Supplier: Forest Ready-Mix (pour 1.5 m³ or more).', 'Proveedor: Forest Ready-Mix (1.5 m³ o más).')); }
      add('Gravel base Cr/Run', 'Base de grava Cr/Run', sqm * (base * 0.0254) * 1.6 * 1.05, 'ton', priceOf('a_crrun'));
      add('Forming / lumber', 'Formaleta / madera', area, 'sqft', priceOf('o_forming'));
      break; }
    case 'interlock': { if (!area) break;
      add('Compacted base Cr/Run', 'Base compactada Cr/Run', sqm * (cIn('base', 8) * 0.0254) * 2.0 * 1.10, 'ton', priceOf('a_crrun'));
      add('Bedding sand (chips)', 'Arena de cama (chips)', sqm * (cIn('sand', 1) * 0.0254) * 1.5 * 1.05, 'ton', priceOf('a_chips'));
      add('Pavers (7% cuts)', 'Pavers (7% cortes)', area * 1.07, 'sqft', c.inp.paver !== undefined && c.inp.paver !== '' ? num(c.inp.paver) : priceOf('o_paver'));
      add('Polymeric sand', 'Arena polimérica', Math.ceil(area / 80), 'bag', priceOf('s_polysand'));
      add('Geotextile fabric', 'Geotextil', area, 'sqft', priceOf('s_geo')); break; }
    case 'retaining': { const lf = cIn('lf', 20), ht = cIn('ht', 3), sf = lf * ht;
      add('Wall blocks (10% extra)', 'Bloques de muro (10% extra)', Math.ceil(sf * 1.1), 'each', c.inp.block !== undefined && c.inp.block !== '' ? num(c.inp.block) : priceOf('o_block'));
      add('Drainage clear limestone', 'Grava de drenaje clear limestone', Math.ceil(lf * 0.5), 'ton', priceOf('a_clear'));
      add('Geotextile fabric', 'Geotextil', sf, 'sqft', priceOf('s_geo'));
      add('Stone adhesive (XP Bond)', 'Adhesivo para piedra (XP Bond)', Math.ceil(lf / 10), 'tube', priceOf('s_adhesive')); break; }
    case 'excavation': { if (!area) break; const dep = cIn('depth', 12);
      add('Disposal loads', 'Cargas de disposición', Math.ceil(sqm * (dep * 0.0254) / 6), 'load', c.inp.load !== undefined && c.inp.load !== '' ? num(c.inp.load) : priceOf('o_load'));
      break; }
    case 'powerwash': { if (!area) break;
      add('Power washing', 'Lavado a presión', area, 'sqft', priceOf('o_pw_rate'));
      if (cIn('seal', 0) > 0) add('Sealer', 'Sellador', area, 'sqft', priceOf('o_pw_seal'));
      add('Chemicals / detergent', 'Químicos / detergente', area, 'sqft', priceOf('o_pw_chem')); break; }
    case 'turf': { if (!area) break;
      add('Synthetic turf (10% extra)', 'Pasto sintético (10% extra)', area * 1.10, 'sqft', priceOf('t_turf'));
      add('Turf infill', 'Infill', area * cIn('infill', 1.5), 'lb', priceOf('t_infill'));
      add('Turf nails (every 6")', 'Clavos de turf (cada 6")', Math.ceil(area / 0.25), 'each', priceOf('t_nails'));
      if (cIn('seams', 0) > 0) add('Seaming tape', 'Cinta de unión', cIn('seams', 0), 'ft', priceOf('t_seam'));
      if (cIn('weed', 1) > 0) add('Weed barrier', 'Barrera de maleza', area * 1.05, 'sqft', priceOf('t_weed'));
      add('Gravel base Cr/Run', 'Base de grava Cr/Run', sqm * (cIn('base', 4) * 0.0254) * 1.6 * 1.05, 'ton', priceOf('a_crrun')); break; }
    case 'drainage': { const lf = cIn('lf', 50);
      add('Weeping tile 4"', 'Tubo weeping tile 4"', lf, 'ft', priceOf('d_tile'));
      if (cIn('sock', 1) > 0) add('Filter sock', 'Filter sock', lf, 'ft', priceOf('d_sock'));
      add('Drainage gravel (clear limestone)', 'Grava de drenaje (clear limestone)', Math.ceil(lf * 0.08), 'ton', priceOf('a_clear'));
      if (cIn('basins', 1) > 0) add('Catch basin(s)', 'Catch basin(s)', cIn('basins', 1), 'each', priceOf('d_basin'));
      add('Geotextile fabric', 'Geotextil', lf * 2, 'sqft', priceOf('s_geo')); break; }
    case 'framing': {
      [['s2x4', '2x4 studs (8ft)', 'Studs 2x4 (8ft)', 'each', 'l_2x4'], ['s2x6', '2x6 (8ft)', '2x6 (8ft)', 'each', 'l_2x6'], ['s2x8', '2x8 (8ft)', '2x8 (8ft)', 'each', 'l_2x8'], ['ply34', 'Plywood 3/4"', 'Plywood 3/4"', 'sheet', 'l_ply34'], ['ply12', 'Plywood 1/2"', 'Plywood 1/2"', 'sheet', 'l_ply12'], ['rebar', 'Rebar #4 (20ft)', 'Varilla #4 (20ft)', 'bar', 'l_rebar4'], ['nails', 'Galvanized nails 10" (25 lb box)', 'Clavos galv. 10" (caja 25 lb)', 'box', 'l_nails10'], ['pl', 'PL Premium glue', 'Pegamento PL Premium', 'tube', 'l_plglue'], ['anchors', 'Anchor bolts 1/2"', 'Pernos ancla 1/2"', 'each', 'l_anchor']]
        .forEach(([k, en, esl, u, pk]) => { if (cIn(k, 0) > 0) add(en, esl, cIn(k, 0), u, priceOf(pk)); });
      if (!rows.length) notes.push(L('Enter quantities above.', 'Escribe las cantidades arriba.')); break; }
    case 'parging': { const sf = cIn('lf', 30) * cIn('ht', 4);
      add('Parging mix (30 kg bags)', 'Mezcla de pargeo (bolsas 30 kg)', Math.ceil(sf / 25 * cIn('coats', 2) * 1.10), 'bag', priceOf('f_pargmix'));
      add('Bonding agent', 'Bonding agent', Math.ceil(sf / 100), 'L', priceOf('f_bonding'));
      add('Fiber mesh (optional)', 'Malla de fibra (opcional)', Math.ceil(sf / 50), 'roll', priceOf('f_mesh')); break; }
  }
  return { rows, notes };
}
function calcLabour() {
  const c = S.calc, es = S.lang === 'es', days = num(c.lab.days), rows = [], eq = [], disp = [], h = hf(), L = (a, b) => es ? b : a;
  LAB.forEach(([k, en, esl, pk]) => { const n = num(c.lab[k]); if (n > 0 && days > 0) rows.push({ label: `${es ? esl : en}: ${n} × ${days} ${es ? 'días' : 'days'}`, cost: n * days * priceOf(pk) }); });
  const labSum = rows.reduce((x, y) => x + y.cost, 0), bp = priceOf('o_burden');
  if (labSum > 0 && bp > 0) rows.push({ label: L(`Payroll burden ${bp}% (WSIB, CPP/EI, vacation)`, `Carga de nómina ${bp}% (WSIB, CPP/EI, vacaciones)`), cost: labSum * bp / 100 });
  const own = c.lab.own === '1'; let fuelDays = 0;
  EQP.forEach(([k, en, esl, pk]) => { const d = num(c.lab[k]); if (d > 0) { const pr = eqPrice(pk); if (k !== 'd_plate') fuelDays += d; eq.push({ label: `${es ? esl : en}: ${d} × ${money(pr)}${own ? '' : ' + HST'}`, cost: d * pr * (own ? 1 : 1 + h) }); } });
  if (fuelDays > 0) eq.push({ label: L(`Fuel estimate (${fuelDays * priceOf('o_fuel_day')} L) + HST`, `Combustible estimado (${fuelDays * priceOf('o_fuel_day')} L) + HST`), cost: fuelDays * priceOf('o_fuel_day') * priceOf('o_fuel') * (1 + h) });
  const other = num(c.lab.other);
  if (other > 0) eq.push({ label: es ? 'Otros costos' : 'Other costs', cost: other });
  const dl = (n, label, price) => { if (n > 0) disp.push({ label, qty: n, unit: '', price, cost: n * price * (1 + h), hst: h > 0 }); };
  dl(num(c.lab.d_tri), L('Triaxle loads', 'Viajes de triaxle'), priceOf('d_triaxle'));
  dl(num(c.lab.d_truck), L('Dump truck trips', 'Viajes de camión de volteo'), priceOf('d_truck'));
  const sz = c.lab.d_bins || '8';
  dl(num(c.lab.d_binn), L(`Bins ${sz} yd (+${priceOf('d_binfuel')}% fuel)`, `Bins ${sz} yd (+${priceOf('d_binfuel')}% combustible)`), priceOf('d_bin' + sz) * (1 + priceOf('d_binfuel') / 100));
  return { labour: rows, equip: eq, disp, own };
}
function calcTotals() {
  const c = S.calc, r = calcRows(), lb = calcLabour(), sum = a => a.reduce((x, y) => x + y.cost, 0);
  const mat = sum(r.rows), lab = sum(lb.labour), eqp = sum(lb.equip), dsp = sum(lb.disp), cost = mat + lab + eqp + dsp;
  const mu = (c.markup === null || c.markup === '' ? priceOf('o_markup') : num(c.markup)) / 100, price = cost * (1 + mu);
  return { r, lb, mat, lab, eqp, dsp, cost, mu, price, rounded: Math.ceil(price / 10) * 10 };
}
function calcOut() {
  const T0 = calcTotals(), es = S.lang === 'es', { r, lb, mat, lab, eqp, dsp, cost, mu, price, rounded } = T0;
  if (!r.rows.length && !lb.labour.length && !lb.equip.length && !lb.disp.length) return `<p class="mute">${r.notes.join(' ') || t('calcEnter')}</p>`;
  const line = x => `<div class="sum"><span>${esc(x.label)}${x.qty !== undefined ? `<br><span class="mute">${x.qty.toFixed(2)} ${esc(x.unit)} × ${money(x.price)}${x.hst ? ' + HST' : ''}</span>` : ''}</span><b>${money(x.cost)}</b></div>`;
  const sec = (name, arr, tot) => arr.length ? `<div class="h2" style="margin:10px 0 2px">${name}</div>${arr.map(line).join('')}<div class="sum"><span class="mute">${t('subtotal')}</span><b>${money(tot)}</b></div>` : '';
  return `<div class="card">${sec(t('materials'), r.rows, mat)}${r.notes.map(n => `<p class="mute" style="color:var(--gold)">⚠ ${esc(n)}</p>`).join('')}${sec(t('labour'), lb.labour, lab)}${sec(t('equip'), lb.equip, eqp)}${sec(es ? 'Disposal' : 'Disposal', lb.disp, dsp)}${lb.own && lb.equip.some(e => /\$0\.00|× \$0 /.test(e.label)) ? `<p class="mute" style="color:var(--gold)">⚠ ${es ? 'Equipo propio sin tarifa: ponla en la lista de precios.' : 'Own equipment has no rate: set it in the price list.'}</p>` : ''}
    <div class="sum tot" style="color:var(--text)"><span>${t('totalCost')}</span><span>${money(cost)}</span></div>
    <div class="sum"><span>${t('markup')} ${Math.round(mu * 100)}%</span><b>${money(price - cost)}</b></div>
    <div class="sum tot"><span>${t('clientPrice')}</span><span>${money(price)}</span></div>
    <div class="sum"><span class="mute">${t('plusHst')}</span><span class="mute">${money(price * 1.13)}</span></div>
    <div class="sum"><span class="mute">${t('realMargin')}</span><span class="mute">${price ? Math.round((price - cost) / price * 100) : 0}%</span></div></div>
    <button class="btn" data-act="calc2quote" style="width:100%;margin-bottom:10px">${t('makeQuote')} (${money(rounded)})</button>`;
}
function liveCalc() { const el = document.getElementById('calc_out'); if (el) el.innerHTML = calcOut(); }
function vCalc() {
  calcInit(); const c = S.calc, es = S.lang === 'es';
  const fields = (CALC_FIELDS[c.type] || []).map(f => {
    const [k, en, esl, def, kind] = f, lab = es ? esl : en;
    if (kind === 'concrete') return `<div class="grow"><label>${lab}</label><select data-c="${k}">${(S.prices || []).filter(p => p.category === 'concrete' && p.key.startsWith('c_f_') && p.key !== 'c_f_surcharge').map(p => `<option value="${p.key}" ${(c.inp[k] || def) === p.key ? 'selected' : ''}>${esc(p.label)} - ${money(p.price)}/m³</option>`).join('')}</select></div>`;
    const val = kind === 'price' ? (c.inp[k] ?? '') : (c.inp[k] ?? def);
    return `<div class="grow"><label>${lab}</label><input data-c="${k}" inputmode="decimal" value="${esc(val)}" ${kind === 'price' ? `placeholder="${priceOf(def)}"` : ''}></div>`;
  }).join('');
  const typeOpts = Object.entries(CALC_TYPES).map(([k, v]) => `<option value="${k}" ${c.type === k ? 'selected' : ''}>${es ? v.es : v.en}</option>`).join('');
  return shell(`<div class="card"><label>${t('jobType')}</label><select data-act="ctype">${typeOpts}</select>
    ${CALC_TYPES[c.type].area ? `<label>${t('areaSqft')}</label><input data-c="area" inputmode="decimal" value="${esc(c.area || '')}">` : ''}
    <div class="row wrap">${fields}</div>
    <div class="h2" style="margin:10px 0 0">${t('labour')} / ${t('equip')}</div><div class="row wrap"><div class="grow"><label>${t('days')}</label><input data-l="days" inputmode="decimal" value="${esc(c.lab.days ?? '')}"></div>${LAB.map(([k, en, esl]) => `<div class="grow"><label>${es ? esl : en}</label><input data-l="${k}" inputmode="decimal" value="${esc(c.lab[k] ?? '')}"></div>`).join('')}</div>
    <div class="row wrap">${EQP.map(([k, en, esl]) => `<div class="grow"><label>${es ? esl : en}</label><input data-l="${k}" inputmode="decimal" value="${esc(c.lab[k] ?? '')}"></div>`).join('')}<div class="grow"><label>${t('otherCosts')}</label><input data-l="other" inputmode="decimal" value="${esc(c.lab.other ?? '')}"></div></div>
    <div class="row wrap"><div class="grow"><label>${es ? 'Equipo' : 'Equipment'}</label><select data-l="own"><option value="0" ${c.lab.own !== '1' ? 'selected' : ''}>${es ? 'Renta' : 'Rental'}</option><option value="1" ${c.lab.own === '1' ? 'selected' : ''}>${es ? 'Propio' : 'Own'}</option></select></div>
    <div class="grow"><label>${es ? 'HST en costos' : 'HST on costs'}</label><select data-l="hst"><option value="1" ${c.lab.hst !== '0' ? 'selected' : ''}>${es ? 'Incluir' : 'Include'} ${priceOf('o_hst')}%</option><option value="0" ${c.lab.hst === '0' ? 'selected' : ''}>${es ? 'No incluir' : 'Exclude'}</option></select></div></div>
    <div class="h2" style="margin:10px 0 0">Disposal</div><div class="row wrap">
    <div class="grow"><label>${es ? 'Viajes triaxle' : 'Triaxle loads'}</label><input data-l="d_tri" inputmode="decimal" value="${esc(c.lab.d_tri ?? '')}"></div>
    <div class="grow"><label>${es ? 'Viajes camión' : 'Dump truck trips'}</label><input data-l="d_truck" inputmode="decimal" value="${esc(c.lab.d_truck ?? '')}"></div>
    <div class="grow"><label>Bins (#)</label><input data-l="d_binn" inputmode="decimal" value="${esc(c.lab.d_binn ?? '')}"></div>
    <div class="grow"><label>${es ? 'Tamaño bin' : 'Bin size'}</label><select data-l="d_bins">${[4, 6, 8, 10, 14].map(z => `<option value="${z}" ${(c.lab.d_bins || '8') == z ? 'selected' : ''}>${z} yd</option>`).join('')}</select></div></div>
    <label>${t('markup')} % <span class="mute">(${priceOf('o_markup')}%)</span></label><input data-c="markup" inputmode="decimal" value="${esc(c.markup ?? '')}" placeholder="${priceOf('o_markup')}"></div>
    <div id="calc_out">${calcOut()}</div><button class="btn sec" data-act="prices" style="width:100%">${t('priceList')}</button>`, t('calc'));
}
function vPrices() {
  const cats = {}; (S.prices || []).forEach(p => (cats[p.category] = cats[p.category] || []).push(p)); const es = S.lang === 'es';
  return shell(`<div class="h2"><button class="btn sec sm" data-act="backcalc">←</button><div class="grow">${t('priceList')}</div></div><p class="mute">${t('priceHint')}</p>
    ${Object.entries(cats).map(([k, list]) => `<div class="h2">${(CAT_NAMES[k] || [k, k])[es ? 1 : 0]}</div><div class="card">${list.map(p => `<div class="row" style="margin-bottom:8px"><div class="grow"><div>${esc(p.label)}</div><div class="mute">${esc([p.supplier, p.unit && ('/' + p.unit), p.note].filter(Boolean).join(' · '))}</div></div><input style="width:96px" inputmode="decimal" data-pid="${p.id}" value="${esc(p.price)}"></div>`).join('')}</div>`).join('')}`, t('calc'));
}
async function savePrice(el) { const v = num(el.value); await must(sb.from('price_book').update({ price: v, updated_at: new Date().toISOString() }).eq('id', el.dataset.pid)); const r = S.prices.find(p => p.id === el.dataset.pid); if (r) r.price = v; toast(t('saved')); }

async function calcToQuote() {
  const T0 = calcTotals(), c = S.calc;
  if (!T0.cost) { toast(t('calcEnter')); return; }
  await openQuote(null);
  const d = S.draft, svc = CALC_SERVICE[c.type], variant = T0.mat > 0 ? 'materials' : 'labour';
  let it = null;
  if (svc) { const tp = templateFor(svc, variant, d.lang); if (tp) it = itemFromTemplate(tp, d); }
  if (!it) it = { service_key: null, variant, title: (CALC_TYPES[c.type][d.lang === 'es' ? 'es' : 'en']), price: '', years: 2, scope: '', specs: '', approach: '', exclusions: '', disclosures: '', warranty_text: '' };
  it.price = String(T0.rounded); it.est_cost = Math.round(T0.cost * 100) / 100;
  d.items.push(it); S.tab = 'quotes'; render(); toast(t('quoteReady'));
}
