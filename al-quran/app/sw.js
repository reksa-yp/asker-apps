// Naikkan INTI setiap rilis. Naikkan DATA hanya bila isi data/ atau fonts/ berubah, supaya pembaruan tetap ringan.
const INTI = 'alquran-inti-2.0', DATA = 'alquran-data-1';
const BERKAS = ['./', 'logo.webp', 'qr-saweria.png', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png'];
const ISI = ['data/meta.js', ...['montserrat-latin', 'montserrat-latin-ext', 'literata-latin', 'literata-latin-ext', 'amiri-quran'].map(f => `fonts/${f}.woff2`), ...Array.from({length: 114}, (_, i) => `data/s/${i + 1}.json`)];
self.addEventListener('install', e => e.waitUntil((async () => {
  const c = await caches.open(INTI); await c.addAll(BERKAS.map(u => new Request(u, {cache: 'reload'})));
  const d = await caches.open(DATA), ada = (await d.keys()).length;
  if (ada < ISI.length) await d.addAll(ISI);
})()));
self.addEventListener('message', e => { if (e.data === 'pasang') self.skipWaiting(); });
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('alquran-') && x !== INTI && x !== DATA).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  // versi.json, unduhan, dan murottal selalu dari internet
  if (e.request.method !== 'GET' || u.origin !== location.origin || u.pathname.endsWith('versi.json') || u.pathname.includes('/unduh/')) return;
  e.respondWith(caches.match(e.request, {ignoreSearch: true}).then(r => r || fetch(e.request)));
});
