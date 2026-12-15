// Traces : met le jeu en cache pour qu'il fonctionne hors connexion une fois installé.
const CACHE = 'traces-v10';
// Le code du jeu est mis en cache à l'installation ; les photos le sont au fil de la partie.
const SHELL = ['./', 'index.html', 'css/app.css', 'js/art.js', 'js/engine.js', 'manifest.webmanifest', 'icons/icon-180.png', 'icons/icon-192.png', 'icons/icon-512.png',
  ...['nora', 'collier', 'elena', 'coloc', 'nez'].map((n) => 'cases/' + n + '.js')];
self.addEventListener('install', (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL))); self.skipWaiting(); });
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k)))));
  self.clients.claim();
});
// Réseau d'abord (dernière version), cache si hors ligne. Les polices Google sont aussi gardées.
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  const url = new URL(e.request.url);
  const font = /fonts\.(googleapis|gstatic)\.com$/.test(url.hostname);
  if (url.origin !== location.origin && !font) return;
  e.respondWith(fetch(e.request, url.origin === location.origin && !url.pathname.includes('/photos/') ? { cache: 'no-cache' } : {}).then((r) => { const copy = r.clone(); caches.open(CACHE).then((c) => c.put(e.request, copy)); return r; })
    .catch(() => caches.match(e.request)));
});
