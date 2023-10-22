importScripts(
  "https://storage.googleapis.com/workbox-cdn/releases/6.0.2/workbox-sw.js"
);

workbox.routing.registerRoute(
  ({ request }) => request.destination === "image",
  new workbox.strategies.CacheFirst()
  // new workbox.strategies.NetworkFirst()
);

// const staticCacheName = 'site-static';
const staticCacheName = "site-static-ahmed-v2";
const assets = [
  "/",
  "/index.html",
  "./logo.jpeg",
  "./static/css/main.30556ef6.css",
  "./static/css/main.30556ef6.css.map",
  "./static/js/787.cf5769a2.chunk.js",
  "./static/js/787.cf5769a2.chunk.js.map",
  "./static/js/main.f91a9f28.js",
  "./static/js/main.f91a9f28.js.LICENSE.txt",
  "./static/js/main.f91a9f28.js.map",
  "./static/media/index.87283f34b94ab8669cb4.cjs",
];

self.addEventListener("install", (evt) => {
  // console.log('service worker has been installed');
  evt.waitUntil(
    caches.open(staticCacheName).then((cache) => {
      console.log("caching shell assets");
      // cache.addAll() >> It's async task!!
      cache.addAll(assets);
    })
  );
});

// Activate event
self.addEventListener("activate", (evt) => {
  evt.waitUntil(
    caches.keys().then((keys) => {
      // console.log(keys);
      return Promise.all(
        keys
          .filter((key) => key !== staticCacheName)
          .map((key) => caches.delete(key))
      );
    })
  );
});

// fetch event
self.addEventListener("fetch", (evt) => {
  // console.log('fetch event', evt);
  evt.respondWith(
    caches.match(evt.request).then((cacheRes) => {
      return cacheRes || fetch(evt.request);
    })
  );
});
