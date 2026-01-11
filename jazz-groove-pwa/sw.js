/**
 * Service Worker for The Jazz Groove PWA
 * Caches static assets for offline use
 */

const CACHE_NAME = 'jazzgroove-v2';
const STATIC_ASSETS = [
  '/',
  '/index.html',
  '/css/styles.css',
  '/js/app.js',
  '/js/player.js',
  '/js/channels.js',
  '/js/ui.js',
  '/js/sleepTimer.js',
  '/js/mediaSession.js',
  '/js/visualizer.js',
  '/js/storage.js',
  '/js/profile.js',
  '/js/profileUI.js',
  '/icons/icon-192.svg',
  '/icons/icon-512.svg',
  '/manifest.json'
];

// Install - cache static assets
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => {
        console.log('Caching static assets');
        return cache.addAll(STATIC_ASSETS);
      })
      .then(() => self.skipWaiting())
  );
});

// Activate - clean up old caches
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((cacheNames) => {
        return Promise.all(
          cacheNames
            .filter((name) => name !== CACHE_NAME)
            .map((name) => caches.delete(name))
        );
      })
      .then(() => self.clients.claim())
  );
});

// Fetch - cache-first for static assets, network-only for streams
self.addEventListener('fetch', (event) => {
  const url = new URL(event.request.url);

  // Network-only for audio streams
  if (url.hostname.includes('stream') ||
      url.hostname.includes('live365') ||
      url.hostname.includes('radiomast') ||
      url.hostname.includes('1.fm') ||
      url.hostname.includes('radio.co')) {
    return;
  }

  // Network-only for Google Fonts
  if (url.hostname.includes('fonts.googleapis.com') ||
      url.hostname.includes('fonts.gstatic.com')) {
    event.respondWith(fetch(event.request));
    return;
  }

  // Cache-first for static assets
  event.respondWith(
    caches.match(event.request)
      .then((response) => {
        if (response) {
          return response;
        }

        return fetch(event.request)
          .then((response) => {
            // Don't cache non-successful responses
            if (!response || response.status !== 200 || response.type !== 'basic') {
              return response;
            }

            // Clone and cache
            const responseToCache = response.clone();
            caches.open(CACHE_NAME)
              .then((cache) => {
                cache.put(event.request, responseToCache);
              });

            return response;
          });
      })
      .catch(() => {
        // Offline fallback for navigation requests
        if (event.request.mode === 'navigate') {
          return caches.match('/index.html');
        }
      })
  );
});
