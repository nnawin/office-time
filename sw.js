const CACHE = "e11s-board-shell-v5";
const SHELL = ["./index.html", "./styles.css", "./app.js", "./manifest.json", "./favicon.svg", "./apple-touch-icon.png"];
const LIVE_API_HOSTS = new Set(["rt.data.gov.hk", "data.etabus.gov.hk"]);

self.addEventListener("install", (event) => {
  self.skipWaiting();
  event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(SHELL)));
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
  if (LIVE_API_HOSTS.has(url.hostname)) return;
  if (event.request.method !== "GET") return;

  // Network-first for shell assets with cache fallback so updates apply immediately
  event.respondWith(
    fetch(event.request)
      .then((res) => {
        if (res.ok && url.origin === self.location.origin) {
          const copy = res.clone();
          caches.open(CACHE).then((cache) => cache.put(event.request, copy));
        }
        return res;
      })
      .catch(() => caches.match(event.request))
  );
});
