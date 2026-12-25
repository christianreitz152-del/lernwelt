// Service Worker: speichert alle Dateien, damit die App offline läuft.
// Strategie „zuerst Netz“: Mit Internet kommt immer die neueste Version,
// ohne Internet die zuletzt gespeicherte. Neue Dateien in FILES eintragen.
const CACHE = 'lernwelt-v17';
const FILES = [
  './', 'index.html', 'styles.css', 'manifest.webmanifest',
  'js/app.js', 'js/silben.js', 'js/vendor/hypher.js', 'js/vendor/hyphenation-de.js', 'js/storage.js', 'js/speech.js', 'js/generators.js', 'js/exercises/multipleChoice.js', 'js/squishyArt.js', 'content/squishies.js',
  'content/themen.js', 'content/helpers.js', 'content/warm.js', 'js/auswahl.js', 'content/k3/deutsch.js', 'content/k3/lesetexte.js', 'content/k3/mathe.js', 'content/k3/sach.js', 'content/k3/englisch.js', 'content/k4/deutsch.js', 'content/k4/lesetexte.js', 'content/k4/mathe.js', 'content/k4/sach.js', 'content/k4/englisch.js', 'content/pferd/pferd.js', 'content/pferd/bilder.js', 'icons/icon.svg', 'icons/icon-192.png', 'icons/icon-512.png',
];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))));
  self.skipWaiting();
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))));
  self.clients.claim();
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  e.respondWith(
    fetch(req, { cache: 'no-cache' })
      .then(res => {
        if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
        return res;
      })
      .catch(() => caches.match(req, { ignoreSearch: true }).then(r => r || (req.mode === 'navigate' ? caches.match('./') : undefined)))
  );
});
