// Offline support. Each version has its own complete cache, so files of two versions never mix. A new version is
// downloaded in the background and used once every window of the old one is closed.
// scripts/build-sw.mjs writes FILES (everything in dist/) and VERSION (a hash of their content).
const VERSION = '273f9eab87f8'
const CACHE = 'board-scores-' + VERSION
const FILES = ['./', "assets/alegreya-sans-400-CjhwPMrY.woff2", "assets/alegreya-sans-700-CLfiacEI.woff2", "assets/alegreya-sans-800-CfQSeeeE.woff2", "assets/cinzel-700-T8u2Zdor.woff2", "assets/germania-one-400-CGDQoG8m.woff2", "assets/index-Fn-qMlw_.css", "assets/index-fah3dllD.js", "assets/josefin-sans-700-Hrr2cjZ6.woff2", "assets/lilita-one-400-DJTEF1DC.woff2", "assets/nunito-400-DfepEmn9.woff2", "assets/nunito-700-C7eHuTQH.woff2", "assets/nunito-800-LYciruku.woff2", "assets/shrikhand-400-Cigj4J3y.woff2", "icons/icon-192.png", "icons/icon-512.png", "icons/maskable-512.png", "index.html", "manifest.webmanifest"]

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: 'reload' })))))
})

self.addEventListener('activate', (e) => {
  // The origin is shared with the showcase site: only remove our own old caches.
  e.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(keys.filter((k) => k.startsWith('board-scores-') && k !== CACHE).map((k) => caches.delete(k))),
      )
      .then(() => self.clients.claim()),
  )
})

self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return
  e.respondWith(
    caches
      .open(CACHE)
      .then((c) => c.match(e.request, { ignoreSearch: true }))
      .then((cached) => cached || fetch(e.request)),
  )
})
