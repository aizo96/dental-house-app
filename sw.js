// Dental House — Strict pass-through Service Worker (PWA installability only)
// Online-only source of truth: NEVER cache Supabase, API, or cross-origin requests.
self.addEventListener('install', () => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener('fetch', (event) => {
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;
  // Pass through directly to network for same-origin requests too — zero offline API caching.
});
