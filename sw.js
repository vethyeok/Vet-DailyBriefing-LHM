const CACHE_NAME = 'vet-dailybriefing-lhm-v3';
const ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './icon-192.png',
  './badge-96.png',
  './icon-512.png',
  './icon-maskable-512.png',
  './apple-touch-icon.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS)).catch(() => {})
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);

  // Always bypass cache for live Google Sheets CSV sync
  if (url.hostname.includes('google.com') || url.hostname.includes('googleusercontent.com')) {
    event.respondWith(fetch(req));
    return;
  }

  // Network-first for HTML / navigation so updates appear immediately on mobile
  const accept = req.headers.get('accept') || '';
  if (req.mode === 'navigate' || accept.includes('text/html') || url.pathname.endsWith('.html')) {
    event.respondWith(
      fetch(req)
        .then((res) => {
          if (res && res.status === 200) {
            const clone = res.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(req, clone));
          }
          return res;
        })
        .catch(() => caches.match(req).then((cached) => cached || caches.match('./index.html')))
    );
    return;
  }

  // Cache-first for static assets (icons, manifest)
  event.respondWith(
    caches.match(req).then((cached) =>
      cached || fetch(req).then((res) => {
        if (res && res.status === 200 && res.type === 'basic') {
          const clone = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(req, clone));
        }
        return res;
      }).catch(() => cached)
    )
  );
});

self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SHOW_BRIEFING_NOTIF') {
    const title = event.data.title || 'Vet-DailyBriefing-LHM';
    const body = event.data.body || '오늘의 수의학 데일리 브리핑을 확인하세요.';
    self.registration.showNotification(title, {
      body,
      icon: './icon-192.png',
      badge: './badge-96.png',
      tag: 'vet-daily-briefing',
      renotify: true,
      data: { url: './' }
    });
  }
});

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  event.waitUntil(
    clients.matchAll({ type: 'window', includeUncontrolled: true }).then((list) => {
      for (const client of list) {
        if ('focus' in client) return client.focus();
      }
      return clients.openWindow('./');
    })
  );
});
