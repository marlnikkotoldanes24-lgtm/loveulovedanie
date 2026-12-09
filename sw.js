/* Offline support for love u danie. Bump VERSION whenever you change any file so phones re-download. */
const VERSION = 'v1';
const CACHE = 'love-u-danie-' + VERSION;
const FILES = [
 "./",
 "assets/arcade-city-background.png",
 "assets/color-by-number/README.md",
 "assets/color-by-number/manifest.json",
 "assets/color-by-number/picture-01.png",
 "assets/color-by-number/picture-02.png",
 "assets/color-by-number/picture-03.jpg",
 "assets/color-by-number/picture-04.jpg",
 "assets/color-by-number/picture-05.jpg",
 "assets/color-by-number/picture-06.jpg",
 "assets/color-by-number/picture-07.png",
 "assets/color-by-number/picture-08.png",
 "assets/color-by-number/picture-09.png",
 "assets/color-by-number/picture-10.png",
 "assets/finale-kiss.jpg",
 "blockblast.html",
 "cake.html",
 "catch.html",
 "colorbynumber.html",
 "crossword.html",
 "css/android-fixes.css",
 "css/blockblast.css",
 "css/cake.css",
 "css/catch.css",
 "css/colorbynumber.css",
 "css/crossword.css",
 "css/fonts.css",
 "css/jigsaw.css",
 "css/letter.css",
 "css/style.css",
 "data/crosswords.json",
 "favicon.png",
 "fonts/pixelify-sans-latin-400-normal.woff2",
 "fonts/pixelify-sans-latin-500-normal.woff2",
 "fonts/pixelify-sans-latin-600-normal.woff2",
 "fonts/pixelify-sans-latin-700-normal.woff2",
 "icons/icon-192.png",
 "icons/icon-512.png",
 "icons/maskable-512.png",
 "index.html",
 "jigsaw.html",
 "js/blockblast.js",
 "js/cake.js",
 "js/catch.js",
 "js/colorbynumber.js",
 "js/crossword.js",
 "js/jigsaw.js",
 "js/letter.js",
 "js/shared.js",
 "letter.html",
 "manifest.webmanifest",
 "songs/manifest.json",
 "songs/song.mp3"
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES.map((u) => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k.startsWith('love-u-danie-') && k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
  const req = e.request;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return;
  if (req.method === 'HEAD') {
    e.respondWith(caches.match(req.url, { ignoreSearch: true, ignoreMethod: true }).then((r) => new Response(null, { status: r ? 200 : 404 })));
    return;
  }
  if (req.method !== 'GET') return;
  e.respondWith(
    caches.match(req, { ignoreSearch: true }).then((hit) => hit || fetch(req).then((res) => {
      if (res.ok && !req.headers.has('range')) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(req, copy)); }
      return res;
    }).catch(() => (req.mode === 'navigate' ? caches.match('index.html') : Response.error())))
  );
});
