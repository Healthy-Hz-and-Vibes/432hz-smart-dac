const CACHE_NAME = 'smart-dac-432hz-v10.35';
const ASSETS = [
  './',
  './index.html',
  './app.html',
  './uitleg.html',
  './style.css',
  './i18n.js',
  './voorbeeld_geluid.jpg',
  './factor9_grid_432.png',
  './mandala_432hz_live.gif',
  './manifest.json',
  './icon-192.png',
  './icon-512.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  // Laat download-bestanden (.zip, .user.js, losse offline .html) direct vanaf de server komen
  if (req.url.includes('/downloads/')) {
    event.respondWith(fetch(req));
    return;
  }

  event.respondWith(
    fetch(req, { cache: 'no-cache' })
      .then((res) => {
        if (res && res.ok) {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(req, copy));
        }
        return res;
      })
      .catch(() =>
        caches.match(req).then((cached) => {
          if (cached) return cached;
          if (req.mode === 'navigate') {
            return caches.match('./app.html');
          }
          return cached;
        })
      )
  );
});
