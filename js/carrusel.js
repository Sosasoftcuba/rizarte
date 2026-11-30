/* =========================================================================
   carrusel.js  —  Cambia las imagenes del banner cada 10 segundos (segun maqueta)
   Compatibilidad: Firefox 115 / Android 8. Sin ES2022+.
   ========================================================================= */
(function () {
  "use strict";

  function iniciarCarrusel() {
    var slides = document.querySelectorAll(".carrusel__slide");
    if (slides.length === 0) return;
    var indice = 0;

    // Activar la primera slide
    if (slides[0]) slides[0].classList.add("is-active");

    setInterval(function () {
      slides[indice].classList.remove("is-active");
      indice = (indice + 1) % slides.length;
      slides[indice].classList.add("is-active");
    }, 10000); // 10 segundos, tal como pide la maqueta
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", iniciarCarrusel);
  } else {
    iniciarCarrusel();
  }
})();
