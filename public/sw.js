// Service worker minimal : rend l'app installable et garde l'interface en cache.
const CACHE = 'msg-v12';
const SHELL = ['./', 'index.html', 'style.css', 'app.js', 'config.js', 'icon-32.png', 'icon-512.png', 'logo.png', 'splash/green.png', 'splash/blue.png', 'splash/marks.png', 'splash/arm.png', 'splash/green-open.png', 'splash/blue-open.png', 'icons/tab-friends.png', 'icons/tab-chats.png', 'icons/tab-profile.png', 'manifest.webmanifest'];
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
