/* =========================================================================
   service-worker.js  —  Cache offline para RizArte (PWA instalable en Android)
   Estrategia: cache-first con precarga de los archivos esenciales del sitio.
   Compatibilidad: Firefox 115 soporta SW desde hace muchas versiones.
   Nota: el SW vive en la raiz del sitio (RizArte/service-worker.js) para que
   su scope cubra todo, incluido /productos/.
   ========================================================================= */
(function () {
  "use strict";

  var VERSION = "v1.0.0";
  var CACHE = "rizarte-" + VERSION;

  // Recursos esenciales a precargar. Todos locales.
  var RECURSOS = [
    "./",
    "./index.html",
    "./contacto.html",
    "./acerca.html",
    "./css/estilo.css",
    "./js/carrusel.js",
    "./js/fecha.js",
    "./js/navegacion.js",
    "./js/register-sw.js",
    "./manifest.webmanifest",
    "./imágenes/iconos/logo.svg",
    "./imágenes/iconos/banner.svg",
    "./imágenes/iconos/whatsapp.svg",
    "./imágenes/iconos/facebook.svg",
    "./imágenes/iconos/instagram.svg",
    "./imágenes/iconos/telegram.svg",
    "./imágenes/iconos/youtube.svg",
    "./imágenes/iconos/snapchat.svg",
    "./imágenes/iconos/messenger.svg",
    "./imágenes/iconos/correo.svg",
    "./imágenes/gif/slide-1.jpg",
    "./imágenes/gif/slide-2.jpg",
    "./imágenes/gif/slide-3.jpg",
    "./imágenes/gif/slide-4.jpg",
    "./imágenes/gif/slide-5.jpg"
  ];

  self.addEventListener("install", function (event) {
    event.waitUntil(
      caches.open(CACHE).then(function (cache) {
        // Agregamos uno a uno para que un fallo aislado no rompa la instalacion
        return Promise.all(
          RECURSOS.map(function (url) {
            return cache.add(url).catch(function (err) {
              console.warn("[RizArte SW] No se pudo cachear:", url, err);
            });
          })
        );
      }).then(function () {
        return self.skipWaiting();
      })
    );
  });

  self.addEventListener("activate", function (event) {
    event.waitUntil(
      caches.keys().then(function (keys) {
        return Promise.all(
          keys.map(function (key) {
            if (key !== CACHE) {
              return caches.delete(key);
            }
            return undefined;
          })
        );
      }).then(function () {
        return self.clients.claim();
      })
    );
  });

  // Estrategia: cache-first, fallback a red, y opcionalmente cachea nuevas paginas
  self.addEventListener("fetch", function (event) {
    var req = event.request;
    if (req.method !== "GET") return;

    // Solo cacheamos peticiones del mismo origen (http/https locales)
    var url = new URL(req.url);
    if (url.origin !== self.location.origin) return;

    event.respondWith(
      caches.match(req).then(function (cached) {
        if (cached) return cached;
        return fetch(req).then(function (resp) {
          // Copia valida antes de devolverla
          var copia = resp.clone();
          caches.open(CACHE).then(function (cache) {
            cache.put(req, copia).catch(function () {});
          });
          return resp;
        }).catch(function () {
          // Si no hay red ni cache, devolvemos el index como fallback
          return caches.match("./index.html");
        });
      })
    );
  });
})();
