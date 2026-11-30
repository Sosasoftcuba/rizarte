/* Service Worker · RizArte
   - Precacha el app shell en la instalación.
   - stale-while-revalidate para GET (sirve offline y refresca en segundo plano).
   - Excluye video MP4, iframe de Google Maps y terceros (wa.me, facebook, t.me, youtube).
   Requisito para que Chrome/Edge/Android ofrezcan "Instalar". */
var CACHE = 'rizarte-v1';
var APP_SHELL = [
    './index.html',
    './manifest.webmanifest',
    './css/estilo.css',
    './imagenes/iconos/logo.png',
    './imagenes/iconos/logo-192.png',
    './imagenes/iconos/logo-512.png',
    './imagenes/iconos/logo.svg',
    './imagenes/iconos/banner_RizArte.png',
    './imagenes/iconos/facebook.svg',
    './imagenes/iconos/whatsapp.svg',
    './imagenes/iconos/telegram.svg',
    './imagenes/iconos/instagram.svg',
    './imagenes/iconos/youtube.svg',
    './imagenes/iconos/snapchat.svg',
    './imagenes/iconos/previa-rizarte.png'
];

// Dominios que NUNCA se cachean (terceros / iframes / video pesado)
var NO_CACHE_HOSTS = [
    'google.com',
    'youtube.com',
    'wa.me',
    'facebook.com',
    't.me',
    'instagram.com'
];

self.addEventListener('install', function (e) {
    self.skipWaiting();
    e.waitUntil(
        caches.open(CACHE).then(function (c) { return c.addAll(APP_SHELL); })
    );
});

self.addEventListener('activate', function (e) {
    e.waitUntil(
        caches.keys().then(function (keys) {
            return Promise.all(
                keys.filter(function (k) { return k !== CACHE; })
                    .map(function (k) { return caches.delete(k); })
            );
        }).then(function () { return self.clients.claim(); })
    );
});

self.addEventListener('fetch', function (e) {
    if (e.request.method !== 'GET') return;

    // No cachear terceros ni video MP4
    var url;
    try { url = new URL(e.request.url); } catch (_) { return; }
    if (NO_CACHE_HOSTS.some(function (h) { return url.hostname.indexOf(h) !== -1; })) return;
    if (/\.mp4$/i.test(url.pathname)) return;

    e.respondWith(
        caches.match(e.request).then(function (cached) {
            var network = fetch(e.request).then(function (resp) {
                if (resp && resp.status === 200 && resp.type === 'basic') {
                    var copy = resp.clone();
                    caches.open(CACHE).then(function (c) { c.put(e.request, copy); });
                }
                return resp;
            }).catch(function () { return cached; });

            return cached || network;
        })
    );
});