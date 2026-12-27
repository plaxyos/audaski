// Son açılan sürüm telefonda durur: dağda bağlantı yokken harita ve son bilgiler yine açılır.
const C = 'audaski-2', KOK = new URL('./', location).href, ILK = ['', 'yerel.js', 'arazi.json', 'doku.jpg', 'cevre.json', 'cevre.jpg', 'durum.json'].map(x => KOK + x);
addEventListener('install', e => e.waitUntil(caches.open(C).then(c => c.addAll(ILK)).then(() => skipWaiting())));
addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('audaski-') && x !== C).map(x => caches.delete(x)))).then(() => clients.claim())));
addEventListener('fetch', e => {
  const font = /(^|\.)fonts\.(googleapis|gstatic)\.com$/.test(new URL(e.request.url).hostname);
  if (e.request.url.includes('surum.txt') || e.request.method !== 'GET' || (!e.request.url.startsWith(KOK) && !font)) return;
  const k = e.request.mode === 'navigate' ? KOK : e.request;
  e.respondWith((async () => {
    const c = await caches.open(C), eski = await c.match(k), ag = fetch(e.request).then(r => { if (r.ok) c.put(k, r.clone()); return r });
    if (!eski) return ag; if (font) { ag.catch(() => { }); return eski }
    return Promise.race([ag.catch(() => eski), new Promise(z => setTimeout(z, 4000, eski))]);
  })());
});
