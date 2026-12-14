// (ملاحظة 13) عامل الخدمة لإشعارات الهاتف عبر Firebase Cloud Messaging
importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-messaging-compat.js');

firebase.initializeApp({
    "apiKey": "AIzaSyATipuyNaYVTYv1-KxduHwrfcUAfIAPZNA",
    "authDomain": "jet-logistics-583be.firebaseapp.com",
    "projectId": "jet-logistics-583be",
    "storageBucket": "jet-logistics-583be.firebasestorage.app",
    "messagingSenderId": "1072364430095",
    "appId": "1:1072364430095:web:4caa5323a44c7ff239547a"
});

const jetMessaging = firebase.messaging();

jetMessaging.onBackgroundMessage(function (payload) {
    const n = (payload && payload.notification) || {};
    const d = (payload && payload.data) || {};
    const title = n.title || d.title || 'JET Logistics';
    const body = n.body || d.body || '';
    self.registration.showNotification(title, {
        body: body,
        icon: './logo.png',
        badge: 'data:image/png;base64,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',
        dir: 'rtl',
        lang: 'ar',
        tag: d.tag || 'jet-order',
        data: { url: d.url || './admin.html' }
    });
});

self.addEventListener('notificationclick', function (event) {
    event.notification.close();
    const target = (event.notification.data && event.notification.data.url) || './admin.html';
    event.waitUntil(
        clients.matchAll({ type: 'window', includeUncontrolled: true }).then(function (list) {
            for (let i = 0; i < list.length; i++) {
                if (list[i].url.indexOf('Logistics') > -1 && 'focus' in list[i]) return list[i].focus();
            }
            if (clients.openWindow) return clients.openWindow(target);
        })
    );
});
