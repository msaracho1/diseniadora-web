# Portfolio 2026

React, TypeScript y Vite. Usá Node 24, ejecutá `npm ci` y luego `npm run dev`. Para validar y generar el sitio estático ejecutá `npm run lint` y `npm run build`. El resultado queda en `dist/`.

## Imágenes

Las 18 portadas de la galería están en `public/portadas/`. Usá imágenes a color con proporción 415 × 248. El gris se aplica por CSS.

Para completar cada detalle exportá el frame completo de Figma a 1440 px de ancho y guardalo en `src/proyectos/` con uno de estos nombres. También se admiten JPG, JPEG y WebP con extensión en minúsculas. Para combinar imágenes y videos, seguí el ejemplo al final. Volvé a compilar después de agregar archivos.

Don Satur y Recursive ya tienen su frame. Hasta que llegue cada imagen, la página muestra el título, la categoría y la portada en color. La X y el enlace inferior vuelven a la tarjeta correspondiente. Si el frame contiene enlaces dibujados, hace falta agregar sus destinos por separado.

- Much Music — much-music.png
- Nuestros Guardianes — guardianes.png
- Potencia Bernarda — potencia-bernarda.png
- Sombra Sushi — sombra.png
- Raid Stream — raid.png
- Mutantes — mutantes.png
- Destellos de Belleza — destellos.png
- Colección Marina Yuszczuk — marina.png
- Herencia — herencia.png
- Daze Gin Tonic — daze.png
- Scholas Ocurrentes — scholas.png
- Snowball — snowball.png
- Kantuta — kantuta.png
- Precursores Georges Méliès — melies.png
- White Chicks — white-chicks.png
- Expediente Marta — expediente-marta.png

## Videos

Agregá archivos MP4 (H.264 y AAC) o WebM en `src/proyectos/`. Por ejemplo, `recursive.mp4` se reproduce con controles debajo de `recursive.webp`. Si solo hay video, se muestra debajo del título.

Para intercalar contenido, exportá el diseño en bloques y numeralos en el orden que quieras. Por ejemplo, `melies.01.webp`, `melies.02.mp4` y `melies.03.webp`. Los archivos sin número van primero. Si dividís una imagen completa en bloques, sacá la versión completa para evitar duplicarla.
