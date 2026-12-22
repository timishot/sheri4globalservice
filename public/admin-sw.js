// Service worker for the installed admin app.
// It only provides an offline screen. Invoices and other admin pages are never
// cached on the device: they are always loaded fresh from the server.
const CACHE = "admin-shell-v1";
const OFFLINE_URL = "/admin-offline.html";
const PRECACHE = [OFFLINE_URL, "/assets/icons/admin-192.png"];

self.addEventListener("install", (event) => {
    event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(PRECACHE)));
    self.skipWaiting();
});

self.addEventListener("activate", (event) => {
    event.waitUntil(
        caches
            .keys()
            .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
            .then(() => self.clients.claim()),
    );
});

self.addEventListener("fetch", (event) => {
    const url = new URL(event.request.url);
    if (event.request.mode === "navigate") {
        event.respondWith(fetch(event.request).catch(() => caches.match(OFFLINE_URL)));
    } else if (url.origin === self.location.origin && PRECACHE.includes(url.pathname)) {
        // Files used by the offline screen itself.
        event.respondWith(fetch(event.request).catch(() => caches.match(url.pathname)));
    }
});
