// JET service worker: كاش للملفات الثابتة + network-first للصفحات
const JET_CACHE = 'jet-static-v3';
const JET_PAGES = /\/Logistics\/(index|admin|courier|merchant|partner)\.html$|\/Logistics\/$/;
const JET_STATIC = /fonts\.googleapis\.com|fonts\.gstatic\.com|cdnjs\.cloudflare\.com|unpkg\.com|cdn\.tailwindcss\.com|\/qr-gen\.js|\/logo\.png|\/manifest\.json/;

self.addEventListener('install', (event) => {
    self.skipWaiting();
});

self.addEventListener('activate', (event) => {
    event.waitUntil(
        caches.keys().then((keys) => Promise.all(
            keys.filter((k) => k !== JET_CACHE).map((k) => caches.delete(k))
        )).then(() => self.clients.claim())
    );
});

self.addEventListener('fetch', (event) => {
    const req = event.request;
    if (req.method !== 'GET') return;
    const url = req.url;
    // مفيش أي تدخل في نداءات البيانات (Apps Script) ولا Firebase
    if (url.indexOf('script.google.com') > -1 || url.indexOf('firebase') > -1 || url.indexOf('googleapis.com/identitytoolkit') > -1) return;

    if (JET_STATIC.test(url)) {
        event.respondWith(
            caches.open(JET_CACHE).then((cache) => cache.match(req).then((hit) => {
                if (hit) return hit;
                return fetch(req).then((res) => {
                    if (res && (res.ok || res.type === 'opaque')) cache.put(req, res.clone());
                    return res;
                }).catch(() => hit);
            }))
        );
        return;
    }

    if (JET_PAGES.test(url)) {
        event.respondWith(
            fetch(req).then((res) => {
                const copy = res.clone();
                caches.open(JET_CACHE).then((cache) => cache.put(req, copy)).catch(() => {});
                return res;
            }).catch(() => caches.match(req))
        );
    }
});
