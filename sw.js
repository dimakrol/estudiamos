/* Service worker: primero la red (para tener siempre la última versión) y, sin conexión, la copia guardada. */
const CACHE = 'estudiamos-v11';
const ASSETS = [
  './',
  './index.html',
  './css/style.css',
  './js/svg.js',
  './js/data.js',
  './js/units/mates4.js',
  './js/generators.js',
  './js/units/va4.js',
  './js/units/en1.js',
  './js/units/cas4.js',
  './js/units/sci3.js',
  './js/app.js',
  './manifest.webmanifest',
  './icons/icon.svg',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/apple-touch-icon.png',
  './img/cas4/olfatear.jpg',
  './img/cas4/policia.jpg',
  './img/cas4/rescate.jpg',
  './img/cas4/nariz.jpg',
  './img/cas4/trufa-hongo.jpg',
  './img/cas4/galgo.jpg',
  './img/cas4/carlino.jpg',
  './img/cas4/ballena.jpg',
  './img/cas4/donana.jpg',
  './img/cas4/eloisa.jpg',
  './img/cas4/ardilla.jpg',
  './img/cas4/chihuahua.jpg',
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(
    fetch(e.request)
      .then(res => {
        const copy = res.clone();
        caches.open(CACHE).then(c => c.put(e.request, copy));
        return res;
      })
      .catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || caches.match('./index.html')))
  );
});
