/* Offline support: network first, cached copy when offline. Bump VERSION on every publish.
   Cache names MUST start with this app's PREFIX: all isaymotion apps share one origin and one cache storage. */
const PREFIX = 'personality-';
const VERSION = PREFIX + '1.24.0';
const VOICE = 'https://isaymotion.github.io/isabella-voice/voice.js';   // shared read-aloud player, saved too so the device voice works offline
const CORE = ['./data/howto.js', './js/tour.js', './', './index.html', './js/offline.js', './offline-files.json', './css/app.css', './js/app.js', './js/listen.js', './js/tools.js', './data/app-meta.js', './data/changelog.js', './data/hospital.js', './data/strings.js', './data/book.js', './data/glossary.js', './data/ch01.js', './data/ch02.js', './data/ch03.js', './data/ch04.js', './data/ch05.js', './data/ch06.js', './data/ch07.js', './data/ch08.js', './data/ch09.js', './data/ch10.js', './data/ch11.js', './data/ch12.js', './data/ch13.js', './data/ch14.js', './data/ch15.js', './data/ch16.js', './data/ch17.js', './data/ch18.js', './data/ch19.js', './data/applied.js', './js/skins.js', './manifest.webmanifest', './icons/icon-192.png', './icons/icon-512.png', './icons/icon-maskable-512.png'];
self.addEventListener('install', (event) => {
  // add() one by one so a not-yet-uploaded icon cannot make the whole install fail
  event.waitUntil(caches.open(VERSION).then((c) => Promise.all(CORE.map((u) => c.add(u).catch(() => {})))).then(() => caches.open(VERSION)).then((c) => c.add(VOICE).catch(() => {})).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      // Only delete this app's own old caches: other study apps on isaymotion.github.io share this cache storage.
      .then((keys) => Promise.all(keys.filter((k) => k.indexOf(PREFIX) === 0 && k !== VERSION).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});
self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  if (/\/(?:isabella|personality)-voice\/audio\/.*\.mp3$/.test(req.url)) return;   // voice clips stream straight from the network and are never cached here
  event.respondWith(
    fetch(req)
      .then((res) => {
        if (res && (res.ok || res.type === 'opaque')) {
          const copy = res.clone();
          caches.open(VERSION).then((c) => c.put(req, copy));
        }
        return res;
      })
      .catch(() => caches.match(req).then((hit) => hit || (req.url === VOICE ? Response.error() : caches.match('./index.html'))))
  );
});
