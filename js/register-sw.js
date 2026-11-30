/* =========================================================================
   register-sw.js  —  Registra el service worker para modo PWA (instalar en Android)
   Solo se registra si el navegador lo soporta. Esto es lo UNICO que toca internet
   en el sitio (para la instalacion como app), tal como pidio la maqueta.
   Compatibilidad: Firefox 115 / Android 8.
   ========================================================================= */
(function () {
  "use strict";
  if ("serviceWorker" in navigator) {
    window.addEventListener("load", function () {
      // path relativo a la pagina actual; el SW vive en la raiz del sitio
      navigator.serviceWorker.register("service-worker.js").then(
        function (reg) {
          // SW registrado correctamente
          if (window.console) console.log("[RizArte] Service Worker registrado:", reg.scope);
        },
        function (err) {
          if (window.console) console.warn("[RizArte] No se pudo registrar el SW:", err);
        }
      );
    });
  }
})();
