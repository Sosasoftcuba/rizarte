/* =========================================================================
   fecha.js  —  Muestra la fecha/hora actual en zona horaria Caracas (Venezuela)
   La maqueta pide: "Fecha Actual (de los servidores de internet zona Horaria
   Caracas, Venezuela)". Como el sitio debe funcionar 100% local sin internet,
   usamos Intl.DateTimeFormat con zona horaria America/Caracas (funciona offline
   usando el TZ database del propio navegador). Cuba no ajusto la hora este ano,
   por lo que la hora de Caracas es la que se usa como referencia.
   Compatibilidad: Firefox 115 / Android 8. Intl es soportado desde hace anos.
   ========================================================================= */
(function () {
  "use strict";

  function formatearFecha(fecha) {
    var opcionesFecha = {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
      timeZone: "America/Caracas",
      locale: "es-VE"
    };
    var opcionesHora = {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: true,
      timeZone: "America/Caracas",
      timeZoneName: "short"
    };

    var fmtFecha;
    var fmtHora;
    try {
      fmtFecha = new Intl.DateTimeFormat("es-VE", opcionesFecha).format(fecha);
      fmtHora = new Intl.DateTimeFormat("es-VE", opcionesHora).format(fecha);
    } catch (e) {
      // Fallback simple si Intl fallara en un navegador muy viejo
      fmtFecha = fecha.toLocaleDateString("es-VE");
      fmtHora = fecha.toLocaleTimeString("es-VE");
    }
    // Capitalizar primera letra
    if (fmtFecha && fmtFecha.length > 0) {
      fmtFecha = fmtFecha.charAt(0).toUpperCase() + fmtFecha.slice(1);
    }
    return fmtFecha + " - " + fmtHora + " (Hora local)";
  }

  function actualizar() {
    var elementos = document.querySelectorAll("[data-fecha]");
    if (elementos.length === 0) return;
    var texto = formatearFecha(new Date());
    for (var i = 0; i < elementos.length; i++) {
      elementos[i].textContent = texto;
    }
  }

  function iniciar() {
    actualizar();
    // Actualizar cada segundo para que el reloj sea "en vivo"
    setInterval(actualizar, 1000);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", iniciar);
  } else {
    iniciar();
  }
})();
