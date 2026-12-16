/* Sonec service worker: guarda la app del contratista en el teléfono para abrirla sin señal,
   y muestra las notificaciones. Las llamadas a Supabase nunca se guardan aquí. */
const VERSION = 's30';
const CACHE = 'sonec-shell-' + VERSION, RUNTIME = 'sonec-rt-' + VERSION;
const PRECACHE = ['admin.html', 'admin.js', 'api.js', 'biz.js', 'config.js', 'insights.js', 'manifest.webmanifest', 'offline.html', 'pdf.js', 'pwa.js', 'quick.js', 'receipt.js', 'shared.js', 'styles.css', 'team.js', 'vendor/leaflet/leaflet.js', 'vendor/leaflet/leaflet.css', 'icon-180.png', 'icon-192.png', 'icon-512.png', 'vendor/jspdf.umd.min.js', 'vendor/supabase.js'];

self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => Promise.allSettled(PRECACHE.map(u => c.add(new Request(u, { cache: 'reload' })))))); });
self.addEventListener('activate', e => { e.waitUntil((async () => { for (const k of await caches.keys()) if (k !== CACHE && k !== RUNTIME) await caches.delete(k); await self.clients.claim(); })()); });
self.addEventListener('message', e => { if (e.data === 'skipWaiting') self.skipWaiting(); });

self.addEventListener('fetch', e => {
  const req = e.request; if (req.method !== 'GET') return;
  const url = new URL(req.url); if (url.origin !== location.origin) return;
  if (req.mode === 'navigate') {
    e.respondWith((async () => {
      try { const fresh = await fetch(req); if (fresh.ok) (await caches.open(RUNTIME)).put(req, fresh.clone()); return fresh; }
      catch { return (await caches.match(req, { ignoreSearch: true })) || (await caches.match('offline.html')); }
    })());
    return;
  }
  e.respondWith((async () => {
    const cached = await caches.match(req) || await caches.match(req, { ignoreSearch: true });
    const net = fetch(req).then(async res => { if (res.ok && res.type === 'basic' && !req.headers.get('range')) (await caches.open(RUNTIME)).put(req, res.clone()); return res; }).catch(() => cached);
    return cached && !/\.(js|css|html)$/.test(url.pathname) ? cached : (await net.catch(() => null)) || cached || Response.error();
  })());
});

self.addEventListener('push', e => {
  let d = {}; try { d = e.data ? e.data.json() : {}; } catch { d = { body: e.data && e.data.text() }; }
  e.waitUntil(self.registration.showNotification(d.title || 'Sonec', { body: d.body || '', icon: 'icon-192.png', badge: 'icon-192.png', data: { url: d.url || 'admin.html' }, tag: d.tag, renotify: !!d.tag }));
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  const target = new URL(e.notification.data.url || 'admin.html', self.registration.scope).href;
  e.waitUntil((async () => {
    for (const c of await self.clients.matchAll({ type: 'window', includeUncontrolled: true })) if (c.url.split('#')[0] === target.split('#')[0] && 'focus' in c) { c.navigate && c.navigate(target); return c.focus(); }
    return self.clients.openWindow(target);
  })());
});
