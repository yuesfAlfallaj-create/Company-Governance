/* يعمل التطبيق دون اتصال: الملفات تُخدم من الذاكرة وتُحدّث في الخلفية */
const CACHE = 'gov-v2';
const SHELL = ['./', 'index.html', 'guide.html', 'manifest.webmanifest', 'assets/app.css', 'assets/schema.js', 'assets/store.js', 'assets/app.js', 'assets/icon.svg', 'assets/icon-192.png'];
self.addEventListener('install', (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL))); self.skipWaiting(); });
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k)))));
  self.clients.claim();
});
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.open(CACHE).then(async (c) => {
    const hit = await c.match(e.request, { ignoreSearch: true });
    const net = fetch(e.request).then((r) => { if (r.ok) c.put(e.request, r.clone()); return r; }).catch(() => hit);
    return hit || net;
  }));
});
