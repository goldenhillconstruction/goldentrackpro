/* GoldenTrack Pro - Agenda (calendar + events) and Reminders (office only). Add-to-Google-Calendar links. */
const EV_KINDS = { meeting: ['Meeting / site visit', 'Reunión / visita'], start: ['Job start', 'Inicio de obra'], followup: ['Follow-up', 'Seguimiento'], other: ['Other', 'Otro'] };
const EV_COLOR = { meeting: '#3498db', start: '#2ecc71', followup: '#C8A800', other: '#999' };
const PRI = { urgent: ['Urgent', 'Urgente', '#e74c3c'], week: ['This week', 'Esta semana', '#C8A800'], future: ['Upcoming', 'Próximo', '#999'] };
const ymd = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const todayStr = () => ymd(new Date());

async function loadAgenda() {
  try {
    const [ev, rm] = await Promise.all([
      must(sb.from('events').select('*').order('event_date').order('start_time')),
      must(sb.from('reminders').select('*').order('created_at', { ascending: false }))
    ]);
    let tok = null; try { const cs = await sb.from('company_settings').select('calendar_token').maybeSingle(); tok = cs.data && cs.data.calendar_token; } catch (e) { }
    S.ag = { events: ev, rems: rm, ok: true, tok };
  } catch (e) { S.ag = { events: [], rems: [], ok: false }; }
  if (!S.agMode) S.agMode = 'cal';
  if (!S.calM) { const n = new Date(); S.calM = { y: n.getFullYear(), m: n.getMonth() }; }
  if (!S.calSel) S.calSel = todayStr();
}
function googleCalUrl(e) {
  const d = (e.event_date || '').replace(/-/g, ''), st = (e.start_time || '').slice(0, 5).replace(':', ''), en = (e.end_time || '').slice(0, 5).replace(':', '');
  let dates;
  if (!st) { const n = new Date(e.event_date + 'T12:00:00'); n.setDate(n.getDate() + 1); dates = `${d}/${ymd(n).replace(/-/g, '')}`; }
  else { const endT = en || String(Math.min(23, Number(st.slice(0, 2)) + 1)).padStart(2, '0') + st.slice(2); dates = `${d}T${st}00/${d}T${endT}00`; }
  const q = new URLSearchParams({ action: 'TEMPLATE', text: e.title || '', dates, ctz: 'America/Toronto', details: [e.notes, e.client_name && ('Client: ' + e.client_name)].filter(Boolean).join('\n'), location: e.location || '' });
  return 'https://calendar.google.com/calendar/render?' + q.toString();
}
const FEED = tok => `${SUPA_URL}/functions/v1/calendar-feed?t=${tok}`;
function syncCard() {
  const tok = S.ag.tok;
  if (!tok) return `<div class="card"><h3>📅 ${LL('Sync with Google Calendar', 'Sincronizar con Google Calendar')}</h3><p class="mute">${LL('Run patch 9 in Supabase to get your private calendar link.', 'Corre el parche 9 en Supabase para obtener tu link privado de calendario.')}</p></div>`;
  return `<div class="card"><h3>📅 ${LL('Sync with Google Calendar', 'Sincronizar con Google Calendar')}</h3>
    <p class="mute">${LL('1. On a computer open Google Calendar. 2. Other calendars (+) → From URL. 3. Paste this private link → Add calendar. Your events then appear in Google automatically (Google refreshes every few hours).', '1. En una computadora abre Google Calendar. 2. Otros calendarios (+) → Desde URL. 3. Pega este link privado → Agregar calendario. Tus eventos aparecen solos en Google (Google lo actualiza cada unas horas).')}</p>
    <input id="calurl" readonly value="${esc(FEED(tok))}" onclick="this.select()"><div class="sp"></div>
    <div class="row"><button class="btn sm" data-act="copycal">${LL('Copy link', 'Copiar link')}</button><button class="btn sec sm" data-act="regencal">${LL('Make a new link', 'Crear link nuevo')}</button></div>
    <p class="mute">${LL('Anyone with this link can see your events. If it leaks, make a new link.', 'Quien tenga este link puede ver tus eventos. Si se filtra, crea uno nuevo.')}</p></div>`;
}
const evLine = e => {
  const cl = (S.biz?.clients || []).find(c => c.id === e.client_id);
  return `<div class="card click" data-act="event" data-v="${e.id}"><div class="row"><span style="width:10px;height:10px;border-radius:50%;background:${EV_COLOR[e.kind] || '#999'};flex:none"></span><div class="grow"><b>${esc(e.title)}</b><div class="mute">${esc(e.event_date)}${e.start_time ? ' · ' + e.start_time.slice(0, 5) : ''}${cl ? ' · ' + esc(cl.name) : ''}${e.location ? ' · ' + esc(e.location) : ''}</div></div></div></div>`;
};
const remLine = r => `<div class="card"><div class="row"><span style="width:10px;height:10px;border-radius:50%;background:${PRI[r.priority][2]};flex:none"></span><div class="grow"><div>${esc(r.text)}</div><div class="mute">${esc(r.due_date || '')}${r.project_id ? ' · ' + esc((S.biz?.jobs.find(j => j.id === r.project_id) || {}).name || '') : ''}</div></div><button class="btn sec sm" data-act="remdone" data-v="${r.id}">${LL('Done', 'Listo')}</button></div></div>`;

function vAgenda() {
  if (!S.ag) return shell(`<p class="boot">${t('loading')}</p>`, LL('Agenda', 'Agenda'));
  const seg = `<div class="seg" style="margin-bottom:12px"><button data-act="agmode" data-v="cal" class="${S.agMode === 'cal' ? 'on' : ''}">${LL('Calendar', 'Calendario')}</button><button data-act="agmode" data-v="rem" class="${S.agMode === 'rem' ? 'on' : ''}">${LL('Reminders', 'Recordatorios')}</button></div>`;
  const warn = S.ag.ok ? '' : `<p class="err">${LL('Agenda tables are missing. Run patch 8 in Supabase.', 'Faltan las tablas de la agenda. Corre el parche 8 en Supabase.')}</p>`;
  if (S.agMode === 'rem') {
    const open = S.ag.rems.filter(r => !r.done);
    const body = ['urgent', 'week', 'future'].map(k => { const l = open.filter(r => r.priority === k); return `<div class="h2">${LL(PRI[k][0], PRI[k][1])}</div>${l.map(remLine).join('') || `<p class="mute">—</p>`}`; }).join('');
    return shell(`${seg}${warn}<button class="btn" data-act="newrem" style="width:100%;margin-bottom:8px">+ ${LL('New reminder', 'Nuevo recordatorio')}</button>${body}`, LL('Agenda', 'Agenda'));
  }
  const { y, m } = S.calM, first = new Date(y, m, 1).getDay(), dim = new Date(y, m + 1, 0).getDate(), td = todayStr();
  const days = LL('Su Mo Tu We Th Fr Sa', 'Do Lu Ma Mi Ju Vi Sá').split(' ');
  let cells = days.map(d => `<div class="cal-h">${d}</div>`).join('') + '<div></div>'.repeat(first);
  for (let d = 1; d <= dim; d++) {
    const ds = `${y}-${String(m + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`, evs = S.ag.events.filter(e => e.event_date === ds);
    cells += `<div class="cal-d ${ds === td ? 'today' : ''} ${ds === S.calSel ? 'sel' : ''}" data-act="day" data-v="${ds}"><div>${d}</div><div class="dots">${evs.slice(0, 3).map(e => `<i style="background:${EV_COLOR[e.kind] || '#999'}"></i>`).join('')}</div></div>`;
  }
  const sel = S.ag.events.filter(e => e.event_date === S.calSel), up = S.ag.events.filter(e => e.event_date >= td).slice(0, 8);
  return shell(`${seg}${warn}<div class="card"><div class="row"><button class="btn sec sm" data-act="calprev">‹</button><div class="grow" style="text-align:center"><b>${MON[S.lang === 'es' ? 'es' : 'en'][m]} ${y}</b></div><button class="btn sec sm" data-act="calnext">›</button></div><div class="cal">${cells}</div></div>
    <div class="row" style="margin:6px 0"><div class="grow h2" style="margin:0">${esc(S.calSel)}</div><button class="btn sm" data-act="newevent">+ ${LL('Event', 'Evento')}</button></div>${sel.map(evLine).join('') || `<p class="mute">${LL('No events this day.', 'Sin eventos este día.')}</p>`}
    <div class="h2">${LL('Upcoming', 'Próximos')}</div>${up.map(evLine).join('') || `<p class="mute">—</p>`}<div class="sp"></div>${syncCard()}`, LL('Agenda', 'Agenda'));
}

function vEvent() {
  const e = S.ev, B = S.biz || { clients: [], jobs: [] };
  return shell(`<div class="h2"><button class="btn sec sm" data-act="backagenda">←</button><div class="grow">${e.id ? LL('Edit event', 'Editar evento') : LL('New event', 'Nuevo evento')}</div></div>
    <div class="card"><label>${LL('Title', 'Título')}</label><input id="ev_t" value="${esc(e.title || '')}">
    <label>${LL('Type', 'Tipo')}</label><select id="ev_k">${Object.entries(EV_KINDS).map(([k, v]) => `<option value="${k}" ${e.kind === k ? 'selected' : ''}>${LL(v[0], v[1])}</option>`).join('')}</select>
    <label>${LL('Date', 'Fecha')}</label><input id="ev_d" type="date" value="${esc(e.event_date || '')}">
    <div class="row"><div class="grow"><label>${LL('Start', 'Inicio')}</label><input id="ev_s" type="time" value="${esc((e.start_time || '').slice(0, 5))}"></div><div class="grow"><label>${LL('End', 'Fin')}</label><input id="ev_e" type="time" value="${esc((e.end_time || '').slice(0, 5))}"></div></div>
    <label>${LL('Client', 'Cliente')}</label><select id="ev_c"><option value="">—</option>${B.clients.map(c => `<option value="${c.id}" ${e.client_id === c.id ? 'selected' : ''}>${esc(c.name)}</option>`).join('')}</select>
    <label>${LL('Job (optional)', 'Obra (opcional)')}</label><select id="ev_j"><option value="">—</option>${B.jobs.map(j => `<option value="${j.id}" ${e.project_id === j.id ? 'selected' : ''}>${esc(j.name)}</option>`).join('')}</select>
    <label>${LL('Address / location', 'Dirección / lugar')}</label><input id="ev_l" value="${esc(e.location || '')}">
    <label>${LL('Notes', 'Notas')}</label><textarea id="ev_n" rows="3">${esc(e.notes || '')}</textarea><div class="sp"></div>
    <button class="btn" data-act="saveevent" style="width:100%">${t('save')}</button>
    ${e.id ? `<div class="sp"></div><a class="btn sec" target="_blank" rel="noopener" href="${esc(googleCalUrl({ ...e, client_name: (B.clients.find(c => c.id === e.client_id) || {}).name }))}" style="display:block;text-align:center">📅 ${LL('Add to Google Calendar', 'Agregar a Google Calendar')}</a><div class="sp"></div><button class="btn dng sm" data-act="delevent">${t('del')}</button>` : `<p class="mute">${LL('Save first, then you can add it to Google Calendar.', 'Guarda primero y luego puedes agregarlo a Google Calendar.')}</p>`}</div>`, LL('Agenda', 'Agenda'));
}
function vRem() {
  const r = S.rem, B = S.biz || { jobs: [] };
  return shell(`<div class="h2"><button class="btn sec sm" data-act="backagenda">←</button><div class="grow">${LL('New reminder', 'Nuevo recordatorio')}</div></div>
    <div class="card"><label>${LL('Description', 'Descripción')}</label><textarea id="rm_t" rows="3"></textarea>
    <label>${LL('Priority', 'Prioridad')}</label><select id="rm_p">${Object.entries(PRI).map(([k, v]) => `<option value="${k}" ${k === 'week' ? 'selected' : ''}>${LL(v[0], v[1])}</option>`).join('')}</select>
    <label>${LL('Date', 'Fecha')}</label><input id="rm_d" type="date"><label>${LL('Job (optional)', 'Obra (opcional)')}</label><select id="rm_j"><option value="">—</option>${B.jobs.map(j => `<option value="${j.id}">${esc(j.name)}</option>`).join('')}</select><div class="sp"></div>
    <button class="btn" data-act="saverem" style="width:100%">${t('save')}</button></div>`, LL('Agenda', 'Agenda'));
}

async function agendaAct(a, v) {
  const g = x => document.getElementById(x).value.trim();
  switch (a) {
    case 'agmode': S.agMode = v; render(); return true;
    case 'calprev': case 'calnext': { const d = new Date(S.calM.y, S.calM.m + (a === 'calnext' ? 1 : -1), 1); S.calM = { y: d.getFullYear(), m: d.getMonth() }; render(); return true; }
    case 'day': S.calSel = v; render(); return true;
    case 'newevent': S.ev = { kind: 'meeting', event_date: S.calSel || todayStr() }; S.view = 'event'; render(); return true;
    case 'event': S.ev = { ...S.ag.events.find(x => x.id === v) }; S.view = 'event'; render(); return true;
    case 'backagenda': S.view = null; S.ev = null; S.rem = null; render(); return true;
    case 'saveevent': {
      if (!g('ev_t') || !g('ev_d')) { toast(LL('Title and date are required', 'Título y fecha son obligatorios')); return true; }
      const row = { title: g('ev_t'), kind: g('ev_k'), event_date: g('ev_d'), start_time: g('ev_s') || null, end_time: g('ev_e') || null, client_id: g('ev_c') || null, project_id: g('ev_j') || null, location: g('ev_l') || null, notes: g('ev_n') || null };
      if (!row.location && row.project_id) { const j = S.biz.jobs.find(x => x.id === row.project_id); if (j && j.site_address) row.location = j.site_address; }
      if (S.ev.id) await must(sb.from('events').update(row).eq('id', S.ev.id));
      else await must(sb.from('events').insert({ ...row, company_id: S.profile.company_id, created_by: S.user.id }));
      await loadAgenda(); S.calSel = row.event_date; S.view = null; S.ev = null; render(); toast(t('saved')); return true;
    }
    case 'delevent': await must(sb.from('events').delete().eq('id', S.ev.id)); await loadAgenda(); S.view = null; S.ev = null; render(); toast(t('saved')); return true;
    case 'newrem': S.rem = {}; S.view = 'rem'; render(); return true;
    case 'saverem': {
      if (!g('rm_t')) { toast(LL('Enter a description', 'Escribe una descripción')); return true; }
      await must(sb.from('reminders').insert({ company_id: S.profile.company_id, text: g('rm_t'), priority: g('rm_p'), due_date: g('rm_d') || null, project_id: g('rm_j') || null, created_by: S.user.id }));
      await loadAgenda(); S.view = null; S.rem = null; render(); toast(t('saved')); return true;
    }
    case 'copycal': { const u = document.getElementById('calurl').value; try { await navigator.clipboard.writeText(u); toast(LL('Link copied', 'Link copiado')); } catch (e) { document.getElementById('calurl').select(); toast(LL('Select and copy the link', 'Selecciona y copia el link')); } return true; }
    case 'regencal': { if (!confirm(LL('The old link will stop working. Continue?', 'El link anterior dejará de funcionar. ¿Continuar?'))) return true; S.ag.tok = await must(sb.rpc('regen_calendar_token')); render(); toast(t('saved')); return true; }
    case 'remdone': await must(sb.from('reminders').update({ done: true, done_at: new Date().toISOString() }).eq('id', v)); await loadAgenda(); render(); toast(t('saved')); return true;
  }
  return false;
}
