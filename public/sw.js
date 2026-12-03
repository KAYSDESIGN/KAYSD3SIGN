// Service worker minimal : rend l'app installable et garde l'interface en cache.
const CACHE = 'wizbo-v12';
const SHELL = ['./', 'index.html', 'style.css', 'app.js', 'config.js', 'icon-32.png', 'icon-512.png', 'logo.png', 'splash/green.png', 'splash/blue.png', 'splash/marks.png', 'splash/arm.png', 'splash/green-open.png', 'splash/blue-open.png', 'icons/tab-friends.png', 'icons/tab-chats.png', 'icons/tab-profile.png', 'icons/wizz.png', 'icons/send.png', 'icons/theme-sun.png', 'icons/theme-moon.png', 'icons/theme-auto.png', 'manifest.webmanifest'];
self.addEventListener('install', (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL))); self.skipWaiting(); });
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k)))));
  self.clients.claim();
});
// Réseau d'abord (pour avoir toujours la dernière version), cache si hors ligne.
self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;
  e.respondWith(fetch(e.request).then((r) => { const copy = r.clone(); caches.open(CACHE).then((c) => c.put(e.request, copy)); return r; })
    .catch(() => caches.match(e.request)));
});

// Notifications push : affichées même quand l'app est fermée.
self.addEventListener('push', (e) => {
  let d = {};
  try { d = e.data.json(); } catch { d = { body: e.data?.text() }; }
  e.waitUntil(self.registration.showNotification(d.title || 'Wizbo', {
    body: d.body || '', icon: d.icon || 'icon-192.png', badge: 'icon-192.png', tag: d.tag, renotify: !!d.tag,
    vibrate: d.kind === 'wizz' ? [150, 60, 150, 60, 150, 60, 400] : [120, 60, 120], data: { url: d.url || './' },
  }));
});
self.addEventListener('notificationclick', (e) => {
  e.notification.close();
  const url = new URL(e.notification.data?.url || './', self.registration.scope).href;
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((cs) => {
    const c = cs[0];
    if (c) { c.postMessage({ type: 'open', url }); return c.focus(); }
    return self.clients.openWindow(url);
  }));
});
