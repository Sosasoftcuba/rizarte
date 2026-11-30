/* =========================================================================
   navegacion.js  —  Menu hamburguesa para moviles + resaltado de enlace activo
   Compatibilidad: Firefox 115 / Android 8. Sin ES2022+, sin querySelector(:has)
   ========================================================================= */
(function () {
  "use strict";

  function iniciar() {
    // 1. Boton toggle del menu (movil)
    var toggle = document.querySelector(".menu-nav__toggle");
    var menu = document.querySelector(".menu-nav");
    if (toggle && menu) {
      toggle.addEventListener("click", function () {
        menu.classList.toggle("is-abierto");
      });
      // Cerrar al hacer clic en un enlace
      var enlaces = menu.querySelectorAll(".menu-nav__enlace");
      for (var i = 0; i < enlaces.length; i++) {
        enlaces[i].addEventListener("click", function () {
          menu.classList.remove("is-abierto");
        });
      }
    }

    // 2. Resaltar enlace activo segun la URL actual
    var actual = window.location.pathname.split("/").pop() || "index.html";
    var links = document.querySelectorAll(".menu-nav__enlace");
    for (var j = 0; j < links.length; j++) {
      var href = links[j].getAttribute("href") || "";
      var final = href.split("/").pop();
      if (final === actual) {
        links[j].classList.add("is-activo");
      }
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", iniciar);
  } else {
    iniciar();
  }
})();
