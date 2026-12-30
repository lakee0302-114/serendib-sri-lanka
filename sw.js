/* Seylom Travels & Tours — Offline-First PWA Service Worker */
const CACHE_NAME = 'serendib-pwa-v89';
const CORE_ASSETS = [
  './',
  './plan',
  './ai',
  './info',
  './profile',
  './privacy',
  './terms',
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
  './favicon-32x32.png',
  './favicon-192x192.png',
  './apple-touch-icon.png',
  './assets/images/seylom-logo-light.png',
  './assets/images/seylom-logo-dark.png',
  './assets/images/ambuluwawa-tower.jpg',
  './manifest.webmanifest'
];

const CLEAN_ROUTE_MAP = {
  '/': './',
  '/index': './',
  '/index.html': './',
  '/plan': './plan',
  '/plan.html': './plan',
  '/ai': './ai',
  '/ai.html': './ai',
  '/info': './info',
  '/info.html': './info',
  '/profile': './profile',
  '/profile.html': './profile',
  '/privacy': './privacy',
  '/privacy.html': './privacy',
  '/terms': './terms',
  '/terms.html': './terms'
};

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => Promise.allSettled(
        CORE_ASSETS.map((u) => cache.add(new Request(u, { cache: 'reload' })))
      ))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('message', (event) => {
  if (event && event.data === 'SKIP_WAITING') {
    self.skipWaiting();
  }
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
    if (mapped) return caches.match(mapped, { ignoreSearch: true });
    return caches.match('./', { ignoreSearch: true });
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

  // Always bypass stale HTTP subresource cache for HTML/JS/CSS when online
  event.respondWith(
    fetch(req, { cache: 'no-cache' })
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
