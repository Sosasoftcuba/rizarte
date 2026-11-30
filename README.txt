============================================================
 RizArte - Sitio web de manualidades (negocio ficticio)
 Proyecto para clase de diseno
============================================================

Hola Yaritza! Aqui tienes el sitio completo dentro de la carpeta
RizArte/. Todo es estatico (HTML + CSS + JS) y se abre con solo
doble-clic en index.html, sin instalar nada.

------------------------------------------------------------
 COMO PROBARLO EN LOCAL
------------------------------------------------------------

Opcion A) La mas facil:
   1. Descomprime el ZIP.
   2. Entra a la carpeta RizArte/.
   3. Doble clic en index.html -> se abre en tu navegador
      (recomendado Firefox 115 de Windows 7).

Opcion B) Si quieres probarlo como si estuviera online
   (necesario para que funcione el service worker / PWA,
    y para ver el reloj en zona horaria Caracas):
   Abre una terminal dentro de la carpeta RizArte/ y usa:

     python -m http.server 8000

   Luego abre en el navegador: http://localhost:8000/

   Con este metodo podras instalar el sitio como app en Android
   (boton "Anadir a pantalla de inicio" en Chrome/Firefox movil).

------------------------------------------------------------
 ESTRUCTURA DE CARPETAS
------------------------------------------------------------
RizArte/
 +-- index.html             -> Pagina de inicio (12 productos)
 +-- contacto.html          -> Formulario de contacto
 +-- acerca.html            -> Acerca de RizArte
 +-- manifest.webmanifest    -> Configuracion PWA (instalar en Android)
 +-- service-worker.js      -> Cache offline (PWA)
 +-- llms.txt                -> Resumen del sitio para IAs
 +-- README.txt              -> Este archivo
 +-- css/
 |   +-- estilo.css          -> Estilos del sitio
 |   +-- fonts/              -> Fuentes Nunito y Quicksand (woff2)
 +-- js/
 |   +-- carrusel.js         -> Cambia el banner cada 10 segundos
 |   +-- fecha.js            -> Reloj en vivo (zona Caracas)
 |   +-- navegacion.js       -> Menu movil + resaltado de pagina
 |   +-- register-sw.js      -> Registra el service worker (PWA)
 +-- productos/
 |   +-- producto-01.html ... producto-12.html  (12 paginas)
 +-- imagenes/
     +-- productos/          -> 12 fotos ficticias (CAMBIALAS luego)
     +-- gif/                -> 5 slides del carrusel (CAMBIALAS)
     +-- video/              -> manualidades.mp4 (15 seg.)
     +-- iconos/             -> logo.svg, banner.svg, iconos de redes

Nota: la carpeta se llama "imágenes" con tilde, tal como pide
la maqueta. Si tu GitHub Pages la muestra raro, renombrala a
"imagenes" (sin tilde) y actualiza las rutas en los HTML.

------------------------------------------------------------
 QUE TIENES QUE PERSONALIZAR
------------------------------------------------------------
1. TELEFONO DE WHATSAPP
   Aparece como (+53) 51XX-XXXX en TODO el sitio (barra superior,
   panel lateral, footer y paginas de producto). Cuando tengas
   el numero real, busca y reemplaza "51XX-XXXX" por tu numero
   en todos los .html, y tambien "5351XXXXXXX" en los enlaces
   wa.me/ que aparecen en los href.

2. FOTOS DE LOS PRODUCTOS
   Las 12 imagenes de imagenes/productos/producto-01.jpg ...
   producto-12.jpg son fotos de ejemplo (placeholder) de internet.
   Sustituye cada una con la foto REAL de tu producto, conservando
   el mismo nombre de archivo para no tener que tocar el HTML.

3. NOMBRES Y PRECIOS DE LOS PRODUCTOS
   En index.html y en cada productos/producto-XX.html cambie el
   nombre, la descripcion y el precio por los reales de tu
   negocio.

4. ETIQUETAS DE OFERTA / AGOTADO
   En cada pagina de producto hay dos etiquetas: "En Oferta" y
   "Agotado". Solo una se muestra activa. Para cambiarlo, abre
   el HTML del producto y mueve la clase "estado-inactivo" de
   una etiqueta a la otra.

5. VIDEO
   imagenes/video/manualidades.mp4 es un video de 15 segundos
   generado a partir de las slides del carrusel. Sustituyelo
   por un video real de tus manualidades cuando lo tengas.
   Manten el mismo nombre y formato (mp4 H.264) para no romper
   el codigo.

6. REDES SOCIALES
   Los enlaces a Facebook/Instagram/Telegram/YouTube/Snapchat
   apuntan a la pagina principal de cada red. Cambia los href
   por las URLs de tus cuentas reales.

------------------------------------------------------------
 COMPATIBILIDAD
------------------------------------------------------------
- Navegador objetivo: Firefox 115 sobre Windows 7.
- Movil objetivo: Samsung con Android 8.
- Todo el HTML/CSS/JS usa sintaxis compatible con esos navegadores
  (no se usan :has() ni otras funciones muy recientes).
- Todo el sitio funciona offline una vez que el service worker
  cachea los archivos (solo la primera visita necesita internet).

------------------------------------------------------------
 ZONA HORARIA DE LA FECHA
------------------------------------------------------------
La maqueta pedia mostrar la hora de Caracas (Venezuela) porque
Cuba no ajusto el reloj este ano y todos los relojes locales
estan 1 hora atrasados. El reloj del sitio usa Intl.DateTimeFormat
con timeZone America/Caracas y NO necesita internet: lo calcula
el propio navegador a partir de la hora del sistema.

------------------------------------------------------------
 PUBLICARLO EN GITHUB PAGES
------------------------------------------------------------
1. Crea un repositorio en GitHub (ej. rizarte).
2. Sube TODO el contenido de la carpeta RizArte/ a la raiz
   del repositorio (no la carpeta RizArte entera, sino su
   CONTENIDO: index.html, css/, js/, etc.).
3. En Settings > Pages, elige la rama "main" y carpeta "/root".
4. En unos minutos tendras una URL tipo:
   https://tu-usuario.github.io/rizarte/

Para que el service worker funcione en GitHub Pages, recuerda
servirlo desde la raiz (asi esta configurado por defecto).

------------------------------------------------------------
 SI ALGO NO SE VE BIEN
------------------------------------------------------------
- Si las imagenes con tilde (imágenes/) no cargan en Windows,
  renombra la carpeta a "imagenes" (sin tilde) y reemplaza
  "imágenes/" por "imagenes/" en todos los HTML y CSS.

- Si el reloj muestra "Cargando fecha..." para siempre, es que
  el navegador no soporta Intl.DateTimeFormat. Esto solo pasa
  en navegadores muy viejos (antes de 2018). Firefox 115 lo
  soporta sin problemas.

- Si el video no se ve, prueba abrir el sitio con un servidor
  local (opcion B de arriba); algunos navegadores bloquean
  video con file:// en local.

Cualquier ajuste que necesites, dime.

Suerte con la clase!
