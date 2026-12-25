/* Seylom Travels & Tours — Offline-First PWA Service Worker */
const CACHE_NAME = 'serendib-pwa-v55';
const CORE_ASSETS = [
  './',
  './index.html',
  './plan.html',
  './ai.html',
  './info.html',
  './profile.html',
  './privacy.html',
  './terms.html',
  './styles/tokens.css',
  './styles/main.css',
  './styles/plan.css',
  './styles/extras.css',
  './styles/insider.css',
  './styles/ai-chat.css',
  './styles/profile.css',
  './scripts/boot.js',
  './scripts/contact.js',
  './scripts/firebase.js',
  './scripts/data.js',
  './scripts/extras-data.js',
  './scripts/extras.js',
  './scripts/toolkit.js',
  './scripts/insider.js',
  './scripts/site-nav.js',
  './scripts/app.js',
  './scripts/ai-chat.js',
  './scripts/profile.js',
  './scripts/locales/index.js',
  './scripts/locales/en.js',
  './scripts/locales/si.js',
  './favicon.svg',
  './favicon.ico',
  './manifest.webmanifest'
];

const CLEAN_ROUTE_MAP = {
  '/': './index.html',
  '/index': './index.html',
  '/plan': './plan.html',
  '/ai': './ai.html',
  '/info': './info.html',
  '/profile': './profile.html',
  '/privacy': './privacy.html',
  '/terms': './terms.html'
};

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(CORE_ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

function matchNavigationOffline(req, pathname) {
  return caches.match(req, { ignoreSearch: true }).then((cached) => {
    if (cached) return cached;
    const mapped = CLEAN_ROUTE_MAP[pathname];
    if (mapped) return caches.match(mapped);
    return caches.match('./index.html');
  });
}

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  if (url.pathname.startsWith('/api/') || url.pathname.startsWith('/__/')) return;

  // Cache-first for local images & static media so offline browsing is instant
  if (url.pathname.startsWith('/assets/')) {
    event.respondWith(
      caches.match(req, { ignoreSearch: true }).then((cached) => {
        const networkFetch = fetch(req)
          .then((res) => {
            if (res && res.status === 200) {
              const copy = res.clone();
              caches.open(CACHE_NAME).then((c) => c.put(req, copy));
            }
            return res;
          })
          .catch(() => cached);
        return cached || networkFetch;
      })
    );
    return;
  }

  // Network-first for HTML/JS/CSS with clean-URL offline fallback
  event.respondWith(
    fetch(req)
      .then((res) => {
        if (res && res.status === 200) {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((c) => c.put(req, copy));
        }
        return res;
      })
      .catch(() => {
        if (req.mode === 'navigate') {
          return matchNavigationOffline(req, url.pathname);
        }
        return caches.match(req, { ignoreSearch: true });
      })
  );
});
