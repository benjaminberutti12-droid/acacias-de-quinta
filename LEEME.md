# Acacias de Quinta – Guía rápida

Archivos: `index.html` (la página), `config.js` (TODO lo que se edita), carpeta `img/` (fotos).

## Probar en tu computadora
Hacé doble clic en `index.html`. Se abre en el navegador. No hay que instalar nada.

## Cambiar datos (solo en `config.js`, con el Bloc de notas)
- **WhatsApp:** en `whatsapp:` poné el número sin +, espacios ni guiones. Ej.: `"5491122334455"`. Vacío = modo demostración.
- **Precios:** en cada producto cambiá `precio:` (solo número, ej. `1500`). Cuando cargues los reales, poné `preciosDeEjemplo: false`.
- **Disponibilidad:** `disponible: false` muestra "Sin stock".
- **Fotos:** guardá la foto en `img/` con el nombre que figura en `imagen:` (ej. `img/tomate.jpg`). Portada: `img/hero.jpg`. Mejor JPG, ancho ~1200 px, menos de 300 KB.
- **Horarios, zona, Instagram, productos nuevos:** copiá una línea de producto y cambiá sus valores.

## Publicar gratis
**Netlify (lo más simple):** entrá a app.netlify.com/drop, arrastrá la carpeta `acacias-de-quinta` completa y listo: te da un link. Para actualizar, volvé a arrastrarla.
**GitHub Pages:** creá un repositorio público, subí los archivos, y en Settings → Pages elegí la rama `main`, carpeta `/ (root)`.
**Vercel:** importá el repositorio desde vercel.com; no requiere configuración.
