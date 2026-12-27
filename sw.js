// 오프라인 지원: 네트워크 우선, 실패하면 캐시. 앱 파일은 매번 cache: 'no-cache'로 확인(GitHub Pages 10분 캐시 때문).
const CACHE = 'davin-uebt-v17';
const VOICE = 'davin-stimme';   // 음성 묶음(voice/de-<해시>.bin): 이름이 바뀔 때만 새로 받음
const FILES = ['./', 'index.html', 'core.js', 'deutsch2.js', 'mathe2.js', 'room.js', 'ski.js', 'manifest.webmanifest', 'icon.svg', 'icon-180.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES))); self.skipWaiting(); });
self.addEventListener('activate', e => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k.startsWith('davin-uebt-v') && k !== CACHE) await caches.delete(k);
  await self.clients.claim();
})()));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET') return;
  if (/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)) {
    e.respondWith(caches.match(e.request).then(hit => hit || fetch(e.request).then(r => { if (r.ok) { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); } return r; })));
    return;
  }
  if (u.origin !== location.origin) return;
  if (/\/voice\/de-\w+\.bin$/.test(u.pathname)) {
    e.respondWith(caches.open(VOICE).then(async c => {
      const hit = await c.match(e.request);
      if (hit) return hit;
      const r = await fetch(e.request);
      if (r.ok) { await c.put(e.request, r.clone()); for (const k of await c.keys()) if (k.url !== e.request.url) c.delete(k); }
      return r;
    }));
    return;
  }
  e.respondWith(
    fetch(u.href, { cache: 'no-cache' }).then(r => {
      if (r.ok) { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); }
      return r;
    }).catch(() => caches.match(e.request, { ignoreSearch: true }))
  );
});
