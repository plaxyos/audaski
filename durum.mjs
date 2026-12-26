// Palandöken'in resmi sitesindeki açık/kapalı bilgisini site/durum.json dosyasına yazar. Okunamazsa yayındaki son dosya korunur.
import { writeFileSync } from 'node:fs';
const L = { 'L-01': 'LG1', 'L-02': 'LA', 'L-04': 'LB', 'L-05': 'LC', 'L-07': 'LE', 'L-08': 'LG2', 'L-10': 'LV' };
function cevir(j) {
  const t = j?.todaySummaries?.['11'], a = [], k = [];
  if (!(t?.pistes?.length >= 20) || !(t?.lifts?.length >= 7)) throw new Error('biçim değişmiş');
  for (const p of t.pistes) { const i = p.pisteCode || (p.id === 123 ? 'P-123' : ''); if (/^(PL-\d\d|S-\d\d|P-123)$/.test(i)) (p.status === 'open' ? a : k).push(i) }
  for (const l of t.lifts) { const i = L[l.liftCode]; if (i) (l.status === 'open' ? a : k).push(i) }
  return { at: Date.now(), a, k, la: t.lifts.filter(l => l.status === 'open').length, lt: t.lifts.length };
}
const al = async (u) => { const r = await fetch(u, { headers: { accept: 'application/json', 'user-agent': 'Audaski/1.0 (+https://plaxyos.github.io/audaski/)' }, signal: AbortSignal.timeout(20000) }); if (!r.ok) throw new Error(u + ' ' + r.status); return r.json() };
let d;
try { d = cevir(await al('https://www.ejder3200.com/api/public-bundle/home')); console.log('okundu', d.a.length, 'açık', d.k.length, 'kapalı') }
catch (e) { console.warn('::warning::Pist durumu okunamadı:', String(e)); d = await al('https://plaxyos.github.io/audaski/durum.json').catch(() => ({})) }
writeFileSync('site/durum.json', JSON.stringify(d));
