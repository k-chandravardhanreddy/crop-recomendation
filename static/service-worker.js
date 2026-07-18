const CACHE_NAME = 'agripredict-v6';
const ASSETS_TO_CACHE = [
  '/',
  '/manifest.json',
  '/static/css/style.css',
  '/static/js/main.js',
  '/static/images/confusion_matrix.png'
];

// Install Service Worker and cache shell assets
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => {
        console.log('[Service Worker] Caching App Shell...');
        return cache.addAll(ASSETS_TO_CACHE);
      })
      .then(() => self.skipWaiting())
  );
});

// Activate Service Worker and clean old caches
self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys => {
      return Promise.all(
        keys.map(key => {
          if (key !== CACHE_NAME) {
            console.log('[Service Worker] Cleaning old cache:', key);
            return caches.delete(key);
          }
        })
      );
    }).then(() => self.clients.claim())
  );
});

// Fetch events interceptor (Cache-first for static assets, network-first for pages/APIs)
self.addEventListener('fetch', event => {
  const requestUrl = new URL(event.request.url);
  
  // Skip caching for dynamic API calls or POST requests
  if (event.request.method !== 'GET' || requestUrl.pathname.startsWith('/recommend') || requestUrl.pathname.startsWith('/fetch-weather') || requestUrl.pathname.startsWith('/contact-submit') || requestUrl.pathname.startsWith('/delete-prediction')) {
    event.respondWith(fetch(event.request));
    return;
  }
  
  event.respondWith(
    caches.match(event.request)
      .then(cachedResponse => {
        if (cachedResponse) {
          return cachedResponse;
        }
        return fetch(event.request).then(networkResponse => {
          // Cache newly fetched static assets
          if (networkResponse.status === 200 && (requestUrl.pathname.startsWith('/static/') || requestUrl.pathname === '/')) {
            return caches.open(CACHE_NAME).then(cache => {
              cache.put(event.request, networkResponse.clone());
              return networkResponse;
            });
          }
          return networkResponse;
        });
      }).catch(() => {
        // Offline Fallback for html pages
        const acceptHeader = event.request.headers.get('accept');
        if (acceptHeader && acceptHeader.includes('text/html')) {
          return caches.match('/');
        }
      })
  );
});
