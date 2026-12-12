// خدمة التطبيق: تثبيت على الموبايل + إشعارات Firebase
importScripts('https://www.gstatic.com/firebasejs/10.14.1/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.14.1/firebase-messaging-compat.js');
firebase.initializeApp({"apiKey": "AIzaSyDXUOqcuAfVUy2I19yANBIdkSrX4ooWBZY", "authDomain": "malazim-mujtaba.firebaseapp.com", "projectId": "malazim-mujtaba", "storageBucket": "malazim-mujtaba.firebasestorage.app", "messagingSenderId": "685133126508", "appId": "1:685133126508:web:ea27159c6c084205bcf149"});
const messaging = firebase.messaging();

const CACHE = 'malazim-v4';
const FILES = ['./', './index.html', './manifest.json', './icon-192.png', './icon-512.png', './apple-touch-icon.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (url.origin !== location.origin) return; // ملازم Google تمر مباشرة
  e.respondWith(fetch(e.request).then(r => {
    const copy = r.clone();
    caches.open(CACHE).then(c => c.put(e.request, copy));
    return r;
  }).catch(() => caches.match(e.request).then(r => r || caches.match('./index.html'))));
});

// الضغط على الإشعار يفتح التطبيق
self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(clients.matchAll({ type: 'window', includeUncontrolled: true }).then(list => {
    for (const c of list) { if (c.url.indexOf('/malazim/') >= 0 && 'focus' in c) return c.focus(); }
    return clients.openWindow('./');
  }));
});
