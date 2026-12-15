// generated at build time
const CACHE = 'lambda-workshop-mxo81fpb';
const PRECACHE = ["./","manifest.webmanifest","icons/icon-192.png","icons/icon-512.png","icons/apple-touch-icon.png","icons/favicon-32.png","assets/index-viIhPAmq.js","assets/index-C0oHX_cC.css"];
self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(PRECACHE)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()),
  );
});
self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  if (req.mode === 'navigate') {
    // network first for the page so updates show up; fall back to the cached shell offline.
    // Only the app's own index refreshes the cached shell, and only on a real 200 —
    // never an error page, and never another page (e.g. ./guide/).
    const scope = new URL(self.registration.scope);
    const path = new URL(req.url).pathname;
    const isShell = path === scope.pathname || path === scope.pathname + 'index.html';
    e.respondWith(
      fetch(req, { cache: 'no-cache' })
        .then((res) => {
          if (isShell && res.ok && res.type === 'basic') {
            const copy = res.clone();
            caches.open(CACHE).then((c) => c.put('./', copy));
          }
          return res;
        })
        .catch(() => (isShell ? caches.match('./') : caches.match(req).then((hit) => hit || caches.match('./')))),
    );
    return;
  }
  e.respondWith(caches.match(req).then((hit) => hit || fetch(req)));
});
