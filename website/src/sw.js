// timco service worker: works offline after the first visit and loads repeat visits faster.
// Pages: network first (always fresh when online). Images and assets: cache first.
const CACHE = 'timco-{{VERSION}}';
// Keep only real answers: a web page in place of a script or an image must never be stored
const good = (res, page) => res.ok && (page || !/text\/html/.test(res.headers.get('content-type') || ''));
const PRECACHE = ['/', '/assets/site.css?v={{V_CSS}}', '/assets/app.js?v={{V_JS}}', '/assets/data.js?v={{V_DATA}}',
  '/img/site/logo.webp', '/icons/icon-192.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => Promise.all(PRECACHE.map(u => fetch(u, {cache: 'no-cache'}).then(res => {
    if (!good(res, u === '/')) throw new Error('bad answer for ' + u);
    return c.put(u, res);
  })))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  const url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== location.origin) return;
  if (req.mode === 'navigate') {
    e.respondWith(fetch(req).then(res => {
      if (good(res, true)) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
      return res;
    }).catch(() => caches.match(req).then(r => r || caches.match('/'))));
    return;
  }
  if (/^\/(img|assets|icons|og)\//.test(url.pathname)) {
    e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(res => {
      if (good(res)) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
      return res;
    })));
  }
});
