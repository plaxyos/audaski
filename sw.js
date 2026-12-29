// Son açılan sürüm telefonda durur: dağda bağlantı yokken harita ve son bilgiler yine açılır.
const C = 'audaski-5', KOK = new URL('./', location).href, ILK = ['', 'en.html', 'yerel.js', 'arazi.json', 'doku.jpg', 'cevre.json', 'cevre.jpg', ...['b-latin-400','b-latin-500','b-latin-600','c-latin-600','c-latin-700','b-latin-ext-400','b-latin-ext-500','b-latin-ext-600','c-latin-ext-600','c-latin-ext-700'].map(x => `yazi/${x}.woff2`), 'durum.json'].map(x => KOK + x);
addEventListener('install', e => e.waitUntil(caches.open(C).then(c => c.addAll(ILK)).then(() => skipWaiting())));
addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('audaski-') && x !== C).map(x => caches.delete(x)))).then(() => clients.claim())));
addEventListener('fetch', e => {
  const font = /(^|\.)fonts\.(googleapis|gstatic)\.com$/.test(new URL(e.request.url).hostname);
  if (e.request.url.includes('surum.txt') || e.request.method !== 'GET' || (!e.request.url.startsWith(KOK) && !font)) return;
  const k = e.request.mode === 'navigate' ? KOK + (/\/en\.html$/.test(new URL(e.request.url).pathname) ? 'en.html' : '') : e.request;
  e.respondWith((async () => {
    const c = await caches.open(C), eski = await c.match(k), ag = fetch(e.request).then(r => { if (r.ok) c.put(k, r.clone()); return r });
    if (!eski) return ag; if (font) { ag.catch(() => { }); return eski }
    return Promise.race([ag.catch(() => eski), new Promise(z => setTimeout(z, 4000, eski))]);
  })());
});
