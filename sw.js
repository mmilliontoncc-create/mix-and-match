const CACHE_NAME = 'offline-v1';
const ASSETS = ['./', './index.html', './manifest.json'];

// 安裝時儲存檔案
self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS))
  );
});

// 離線時從快取讀取
self.addEventListener('fetch', (e) => {
  e.respondWith(
    caches.match(e.request).then((res) => res || fetch(e.request))
  );
});
