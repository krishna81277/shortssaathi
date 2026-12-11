/* ShortsSaathi service worker v2 — instant repeat opens (11 Dec perf round).
   Strategy:
   - Navigations: network-first with a 2.5s race — fresh shell when the
     network answers quickly, cached shell when it is slow/offline.
     (Pure cache-first shells can strand users on deleted hashed assets
     after a deploy, so freshness wins whenever the network is healthy.)
   - Hashed build assets (/assets/*) + fonts: cache-first (immutable).
   - API/proxy/Firebase traffic: never cached. */
const CACHE = "shortssaathi-v2";
const NAV_TIMEOUT_MS = 2500;

self.addEventListener("install", (event) => {
  event.waitUntil(self.skipWaiting());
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
  if (event.request.method !== "GET") return;
  if (url.hostname.includes("script.google.com")) return;
  if (url.hostname.includes("googleapis.com") && url.pathname.includes("generativelanguage")) return;
  if (url.hostname.includes("firebase") || url.hostname.includes("firestore")) return;

  if (event.request.mode === "navigate") {
    event.respondWith(
      (async () => {
        const cache = await caches.open(CACHE);
        const network = fetch(event.request)
          .then((response) => {
            cache.put("./index.html", response.clone());
            return response;
          })
          .catch(() => null);
        const timeout = new Promise((resolve) => setTimeout(() => resolve(null), NAV_TIMEOUT_MS));
        const winner = await Promise.race([network, timeout]);
        if (winner) return winner;
        const cached = await cache.match("./index.html");
        if (cached) {
          // Keep the background network fetch updating the cache.
          network.catch(() => undefined);
          return cached;
        }
        const fresh = await network;
        return (
          fresh ||
          new Response(
            "<!doctype html><html lang=\"hi-Latn\"><body style=\"font-family:sans-serif;background:#07060F;color:#EDE6D6;padding:24px\"><h1>ShortsSaathi</h1><p>Aap offline ho — internet aate hi ShortsSaathi khul jayega.</p></body></html>",
            { headers: { "Content-Type": "text/html; charset=utf-8" } }
          )
        );
      })()
    );
    return;
  }

  // Cache-first for same-origin build assets and fonts (hashed = immutable).
  if (url.origin === self.location.origin || url.hostname.includes("fonts.g")) {
    event.respondWith(
      caches.match(event.request).then(
        (cached) =>
          cached ||
          fetch(event.request).then((response) => {
            if (response.ok) {
              const copy = response.clone();
              caches.open(CACHE).then((cache) => cache.put(event.request, copy));
            }
            return response;
          })
      )
    );
  }
});
