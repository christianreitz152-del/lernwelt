// Service Worker: speichert alle Dateien, damit die App offline läuft.
// Nach Änderungen an Dateien die Versionsnummer erhöhen.
const CACHE = 'lernwelt-v9';
const FILES = [
  './', 'index.html', 'styles.css', 'manifest.webmanifest',
  'js/app.js', 'js/silben.js', 'js/vendor/hypher.js', 'js/vendor/hyphenation-de.js', 'js/storage.js', 'js/speech.js', 'js/generators.js', 'js/exercises/multipleChoice.js', 'js/squishyArt.js', 'content/squishies.js',
  'content/themen.js', 'icons/icon.svg', 'icons/icon-192.png', 'icons/icon-512.png',
];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES))); self.skipWaiting(); });
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))));
  self.clients.claim();
});
self.addEventListener('fetch', e => {
  e.respondWith(caches.match(e.request).then(r => r || fetch(e.request)));
});
