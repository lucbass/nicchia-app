// Generato da scripts/build-web.mjs: versione e7dea591d0d7.
const CACHE = 'nicchia-e7dea591d0d7', FONTS = 'nicchia-fonts', BASE = "/nicchia-app/";
const FILES = ["/nicchia-app/icons/apple-touch-icon.png","/nicchia-app/icons/icon-192.png","/nicchia-app/icons/icon-512.png","/nicchia-app/icons/icon-maskable-512.png","/nicchia-app/icons/icon.svg","/nicchia-app/index.html","/nicchia-app/manifest.webmanifest"];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll([BASE, ...FILES])).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith('nicchia-') && k !== CACHE && k !== FONTS).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const req = e.request, url = new URL(req.url);
  if (req.method !== 'GET') return;
  if (url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com') {
    e.respondWith(caches.open(FONTS).then(c => c.match(req).then(hit => hit || fetch(req).then(r => { if (r.ok || r.type === 'opaque') c.put(req, r.clone()); return r; }))));
    return;
  }
  if (url.origin !== location.origin || !url.pathname.startsWith(BASE)) return;
  if (req.mode === 'navigate') {
    e.respondWith(fetch(req).then(r => { if (r.ok) { const copy = r.clone(); caches.open(CACHE).then(c => c.put(BASE, copy)); } return r.ok ? r : caches.match(BASE).then(c => c || r); }).catch(() => caches.match(BASE)));
    return;
  }
  e.respondWith(caches.match(req, { ignoreSearch: true }).then(hit => hit || fetch(req)));
});
