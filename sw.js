// Ưu tiên bản mới trên mạng, mất mạng thì dùng bản đã lưu.
const C = 'thapdien', FILES = ['./', 'game.js', 'dela.woff2', 'noto-zh.woff2', 'noto-ja.woff2', 'noto-ko.woff2', 'manifest.webmanifest', 'icon.png'];
self.addEventListener('install', (e) => { self.skipWaiting(); e.waitUntil(caches.open(C).then((c) => c.addAll(FILES))); });
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', (e) => {
  const at = new URL(e.request.url);
  if (e.request.method !== 'GET' || at.origin !== location.origin || at.pathname.startsWith('/cdn-cgi/')) return; // nước của người chơi phải hỏi mới mỗi lần
  e.respondWith(fetch(e.request).then((r) => {
    if (r.ok) { const k = r.clone(); caches.open(C).then((c) => c.put(e.request, k)); }
    return r;
  }).catch(() => caches.match(e.request, { ignoreSearch: true })));
});
