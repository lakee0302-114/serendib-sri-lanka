/* Ceylora Travels — Offline-First PWA Service Worker */
const CACHE_NAME = 'serendib-pwa-v3';
const CORE_ASSETS = [
  './',
  './index.html',
  './plan.html',
  './info.html',
  './styles/tokens.css',
  './styles/main.css',
  './styles/plan.css',
  './styles/extras.css',
  './scripts/boot.js',
  './scripts/contact.js',
  './scripts/data.js',
  './scripts/extras-data.js',
  './scripts/extras.js',
  './scripts/toolkit.js',
  './scripts/site-nav.js',
  './scripts/app.js',
  './scripts/locales/index.js',
  './scripts/locales/en.js',
  './favicon.svg',
  './manifest.webmanifest'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(CORE_ASSETS)).then(() => self.skipWaiting())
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
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  // Network-first for HTML/JS/CSS so updates arrive promptly, with offline cache fallback
  event.respondWith(
    fetch(req)
      .then((res) => {
        if (res && res.status === 200) {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((c) => c.put(req, copy));
        }
        return res;
      })
      .catch(() => caches.match(req).then((cached) => cached || caches.match('./index.html')))
  );
});
