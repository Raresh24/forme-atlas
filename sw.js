// Forme service worker: makes the app installable and usable offline after the first visit.
// Code and data: network first (always fresh when online), cache as fallback.
// Images, fonts and demos: cache first (they only change with a new release, which bumps VERSION).
const VERSION = 'dev'; // replaced by tools/build-web.mjs
const CACHE = 'forme-' + VERSION;
const SHELL = ['./', './index.html', './manifest.webmanifest', './src/style.css', './src/app.js', './src/core.js', './assets/fonts/fonts.css', './assets/icons/icon-192.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('forme-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
const STATIC = /\.(webp|png|jpg|svg|woff2)$|\/demos\//;
self.addEventListener('fetch', e => {
  const req = e.request; const url = new URL(req.url);
  if (url.origin !== location.origin || url.pathname.includes('/api/')) return;
  if (req.method === 'HEAD') { e.respondWith(fetch(req).catch(() => caches.match(req.url, { ignoreSearch: true }).then(hit => hit ? new Response(null, { status: 200, headers: hit.headers }) : Response.error()))); return; }
  if (req.method !== 'GET') return;
  if (STATIC.test(url.pathname)) {
    e.respondWith(caches.match(req, { ignoreSearch: true }).then(hit => hit || fetch(req).then(res => { if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); } return res; })));
  } else {
    e.respondWith(fetch(req).then(res => { if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); } return res; }).catch(() => caches.match(req, { ignoreSearch: true }).then(hit => hit || (req.mode === 'navigate' ? caches.match('./index.html') : Response.error()))));
  }
});
