importScripts('https://storage.googleapis.com/workbox-cdn/releases/6.0.2/workbox-sw.js');

workbox.routing.registerRoute(
  ({ request }) => request.destination === 'image',
  new workbox.strategies.CacheFirst()
  // new workbox.strategies.NetworkFirst()
);

// const staticCacheName = 'site-static';
const staticCacheName = 'site-static-ahmed-v10';
const assets = [
  '/',
  '/index.html',
  '/static/js/787.b9b427e9.chunk.js',
  '/static/js/787.b9b427e9.chunk.js.map',
  '/static/js/main.e327521a.js',
  '/static/js/main.e327521a.js.map',
  '/static/css/main.fc1102ee.css',
  '/static/css/main.fc1102ee.css.map',
  '/logo.jpeg',
  '/manifest.json',
];

self.addEventListener('install', (evt) => {
  // console.log('service worker has been installed');
  evt.waitUntil(
    caches.open(staticCacheName).then((cache) => {
      console.log('caching shell assets');
      // cache.addAll() >> It's async task!!
      cache.addAll(assets);
    })
  );
});

// Activate event
self.addEventListener('activate', (evt) => {
  evt.waitUntil(
    caches.keys().then((keys) => {
      // console.log(keys);
      return Promise.all(keys.filter((key) => key !== staticCacheName).map((key) => caches.delete(key)));
    })
  );
});

// fetch event
self.addEventListener('fetch', (evt) => {
  // console.log('fetch event', evt);
  evt.respondWith(
    caches.match(evt.request).then((cacheRes) => {
      return cacheRes || fetch(evt.request);
    })
  );
});
