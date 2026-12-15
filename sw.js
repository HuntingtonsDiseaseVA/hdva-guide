// Built by build.py from src/sw.template.js. Offline support for hdvaguide.org.
const VERSION = 'hdva-82b62fbf';
const PRECACHE = ["./", "index.html", "start.html", "resources.html", "ssdi.html", "offline.html", "manifest.webmanifest", "icons/icon-192.png", "logo-300.jpg", "assets/app-9914e92b.js", "assets/app2-56769c20.js"];
self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(VERSION).then((c) => c.addAll(PRECACHE)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== VERSION).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return; // never touch other sites
  if (req.mode === 'navigate') {
    // Pages: try the network first so updates show, fall back to the saved copy offline.
    e.respondWith(fetch(req).then((res) => {
      const copy = res.clone(); caches.open(VERSION).then((c) => c.put(req, copy)); return res;
    }).catch(() => caches.match(req).then((r) => r || caches.match('index.html')).then((r) => r || caches.match('offline.html'))));
    return;
  }
  // Files (scripts, icons, photos): use the saved copy, refresh it in the background.
  e.respondWith(caches.match(req).then((hit) => {
    const net = fetch(req).then((res) => { if (res.ok) { const copy = res.clone(); caches.open(VERSION).then((c) => c.put(req, copy)); } return res; }).catch(() => hit);
    return hit || net;
  }));
});
