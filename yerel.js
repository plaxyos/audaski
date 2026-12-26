// Kayıt katmanı: üyelik ve sunucu yok, her şey bu telefonda (localStorage) durur. Uygulama yalnızca window.claude.use('db') görür.
(() => {
  const AN = 'karizi.yerel', oku = () => { try { return JSON.parse(localStorage.getItem(AN)) || {} } catch { return {} } };
  const cal = {}; let durum = null;
  try { durum = JSON.parse(localStorage.getItem('karizi.durum')) } catch { }
  const yaz = v => { try { localStorage.setItem(AN, JSON.stringify(v)) } catch { throw { code: 'quota_exceeded' } } };
  const v = oku(); v.members ||= {}; v.members.ben ||= { n: 'Sen', at: Date.now() };
  // süresi bir gün önce dolan konumlar telefonda da tutulmaz
  for (const [i, l] of Object.entries(v.loc || {})) if (!(l.til > Date.now() - 864e5)) { delete v.loc[i]; if (i !== 'ben') delete v.members[i] }
  try { yaz(v); localStorage.setItem('karizi.who', '"ben"') } catch { }
  const yay = c => { if (!cal[c]) return; const d = { ...oku()[c] }; if (c === 'trip' && durum) d.durum = durum; cal[c]({ docs: Object.entries(d).map(([id, x]) => ({ id, data: () => x })), metadata: { fromCache: false } }) };
  const degis = async (p, x) => { const [c, i] = p.split('/'), t = oku(); t[c] = { ...t[c] }; if (x) t[c][i] = x; else delete t[c][i]; yaz(t); yay(c) };
  addEventListener('storage', e => { if (e.key === AN) Object.keys(cal).forEach(yay) });
  let son = 0; // durum.json boşsa (şimdilik öyle) açık-kapalı bilgisi gösterilmez
  async function tazele() {
    if (document.hidden || Date.now() - son < 6e5) return; son = Date.now();
    try { const d = await (await fetch('durum.json', { cache: 'no-cache' })).json(); if (Array.isArray(d.a) && Array.isArray(d.k) && d.at) { durum = d; localStorage.setItem('karizi.durum', JSON.stringify(d)); yay('trip') } } catch { son = 0 }
  }
  document.addEventListener('visibilitychange', tazele); addEventListener('online', tazele);
  window.claude = { use: async n => { if (n !== 'db') return null; tazele(); return { doc: p => ({ set: x => degis(p, x), delete: () => degis(p, null) }), collection: c => ({ onSnapshot(f) { cal[c] = f; yay(c) } }) } } };
  if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => { });
})();
