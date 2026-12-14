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
        badge: './logo.png',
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
