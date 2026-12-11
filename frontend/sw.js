/* Service worker: makes the site installable as a phone app and lets it
   open without a connection. Always tries the network first so you see
   the latest version; falls back to the last saved copy when offline.
   Account data (Supabase) is never cached here. */
const CACHE = "zayc-v2";
const SHELL = ["./", "./index.html", "./app.css", "./site.css", "./theme.css", "./app.js", "./plan.js", "./music.js",
  "./cloud.js", "./config.js", "./public-data.js", "./assets-data.js", "./health/",
  "./icons/icon-192.png", "./manifest.webmanifest"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).catch(() => {}));
  self.skipWaiting();
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))));
  self.clients.claim();
});
self.addEventListener("fetch", e => {
  const req = e.request, url = new URL(req.url);
  if (req.method !== "GET") return;
  const same = url.origin === location.origin;
  const lib = url.hostname === "cdn.jsdelivr.net" || url.hostname.endsWith("fonts.googleapis.com") || url.hostname.endsWith("fonts.gstatic.com");
  if (!same && !lib) return; // Supabase and everything else: straight to the network
  e.respondWith(fetch(req).then(res => {
    if (res.ok || res.type === "opaque") { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
    return res;
  }).catch(() => caches.match(req, { ignoreSearch: true }).then(r => r || (req.mode === "navigate" ? caches.match("./") : undefined))));
});
