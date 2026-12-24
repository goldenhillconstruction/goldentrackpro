/* GoldenTrack Pro - photos in daily reports (Supabase Storage, private bucket, signed URLs). */
const PH_BUCKET = 'report-photos';
function resizeImage(file, maxSide = 1600, quality = 0.8) {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file), img = new Image();
    img.onload = () => {
      const k = Math.min(1, maxSide / Math.max(img.width, img.height)), c = document.createElement('canvas');
      c.width = Math.round(img.width * k); c.height = Math.round(img.height * k);
      c.getContext('2d').drawImage(img, 0, 0, c.width, c.height); URL.revokeObjectURL(url);
      c.toBlob(b => b ? resolve(b) : reject(new Error('Could not process photo')), 'image/jpeg', quality);
    };
    img.onerror = () => { URL.revokeObjectURL(url); reject(new Error(LL('Could not read this photo. Try a JPG or PNG.', 'No se pudo leer esta foto. Prueba con JPG o PNG.'))); };
    img.src = url;
  });
}
async function uploadReportPhotos(report, files) {
  let n = 0;
  for (const f of files) {
    toast(`${LL('Uploading photo', 'Subiendo foto')} ${++n}/${files.length}`);
    const blob = await resizeImage(f), id = (crypto.randomUUID ? crypto.randomUUID() : String(Date.now()) + n);
    const path = `${S.profile.company_id}/${report.project_id}/${report.id}/${id}.jpg`;
    const up = await sb.storage.from(PH_BUCKET).upload(path, blob, { contentType: 'image/jpeg', upsert: false });
    if (up.error) throw new Error(up.error.message);
    await must(sb.from('report_photos').insert({ company_id: S.profile.company_id, report_id: report.id, storage_path: path }));
  }
}
async function loadReportPhotos(reports) {
  const out = {}; if (!reports.length) return out;
  let rows = []; try { rows = await must(sb.from('report_photos').select('id,report_id,storage_path').in('report_id', reports.map(r => r.id))); } catch (e) { return out; }
  if (!rows.length) return out;
  const r = await sb.storage.from(PH_BUCKET).createSignedUrls(rows.map(x => x.storage_path), 3600);
  const urls = {}; (r.data || []).forEach(d => { if (d.signedUrl) urls[d.path] = d.signedUrl; });
  rows.forEach(x => { if (urls[x.storage_path]) (out[x.report_id] = out[x.report_id] || []).push({ id: x.id, url: urls[x.storage_path], path: x.storage_path }); });
  return out;
}
function photosHTML(reportId) {
  const ph = (S.job && S.job.photos && S.job.photos[reportId]) || [];
  return ph.length ? `<div class="phgrid">${ph.map(p => `<div class="phw"><a href="${esc(p.url)}" target="_blank" rel="noopener"><img src="${esc(p.url)}" loading="lazy" alt=""></a>${isOffice() ? `<button class="phx" data-act="delphoto" data-v="${p.id}" aria-label="${LL('Delete photo', 'Borrar foto')}">✕</button>` : ''}</div>`).join('')}</div>` : '';
}
document.addEventListener('change', e => {
  if (e.target.id === 'r_files') { const n = e.target.files.length, l = document.getElementById('r_filesn'); if (l) l.textContent = n ? `📷 ${n} ${LL('photo(s) ready', 'foto(s) listas')}` : ''; }
});

async function deleteReportPhoto(id) {
  const all = Object.values(S.job.photos || {}).flat(), ph = all.find(p => p.id === id); if (!ph) return;
  if (!confirm(LL('Delete this photo? This cannot be undone.', '¿Borrar esta foto? No se puede deshacer.'))) return;
  await must(sb.from('report_photos').delete().eq('id', id));
  await sb.storage.from(PH_BUCKET).remove([ph.path]);
  await openJob(S.job.id); toast(t('saved'));
}
