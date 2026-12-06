/* ShortsSaathi service worker — app-shell caching for install + offline open.
   Strategy: navigations network-first (fresh app when online, cached shell
   offline); static assets (icons, manifest, fonts) cache-first. API/proxy
   calls are never cached. */
const CACHE = "shortssaathi-v1";
const SHELL = ["./", "./index.html", "./manifest.webmanifest", "./icons/icon-192.png", "./icons/icon-512.png"];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(CACHE)
      .then((cache) => cache.addAll(SHELL).catch(() => undefined))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const url = new URL(event.request.url);
  // Never cache API/proxy traffic or non-GET requests.
  if (event.request.method !== "GET") return;
  if (url.hostname.includes("script.google.com")) return;
  if (url.hostname.includes("googleapis.com") && url.pathname.includes("generativelanguage")) return;
  if (url.hostname.includes("firebase") || url.hostname.includes("firestore")) return;

  if (event.request.mode === "navigate") {
    // Network-first for the app shell, cached index as offline fallback.
    event.respondWith(
      fetch(event.request)
        .then((response) => {
          const copy = response.clone();
          caches.open(CACHE).then((cache) => cache.put("./index.html", copy));
          return response;
        })
        .catch(() =>
          caches.match("./index.html").then(
            (cached) =>
              cached ||
              new Response(
                "<!doctype html><html lang=\"hi-Latn\"><body style=\"font-family:sans-serif;background:#0B0A14;color:#FFF8E7;padding:24px\"><h1>ShortsSaathi</h1><p>Aap offline ho — ShortsSaathi khulega; generation ke liye internet chahiye. / You are offline — generation needs internet.</p></body></html>",
                { headers: { "Content-Type": "text/html; charset=utf-8" } }
              )
          )
        )
    );
    return;
  }

  // Cache-first for same-origin static assets and fonts.
  if (url.origin === self.location.origin || url.hostname.includes("fonts.g")) {
    event.respondWith(
      caches.match(event.request).then(
        (cached) =>
          cached ||
          fetch(event.request).then((response) => {
            const copy = response.clone();
            caches.open(CACHE).then((cache) => cache.put(event.request, copy));
            return response;
          })
      )
    );
  }
});
