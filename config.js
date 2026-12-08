/* ============================================================
   CONFIGURACIÓN DE ACACIAS DE QUINTA
   Este es el ÚNICO archivo que hace falta editar.
   Cuidado: no borres comillas, comas ni llaves.
   ============================================================ */
const CONFIG = {
  nombre: "ACACIAS DE QUINTA",
  eslogan: "De la quinta a tu casa",
  frase: "Verduras frescas, directo a tu barrio",
  zona: "Hudson, Buenos Aires",
  entregas: "Martes y viernes, de 17 a 20 hs",   // ← EDITAR días y horarios

  // WhatsApp del administrador: formato internacional, SIN +, espacios ni guiones.
  // Argentina (celular): 549 + código de área sin 0 + número sin 15.
  // Ejemplo: "5491122334455". Vacío = modo demostración.
  whatsapp: "5491136626701",

  // Mensaje que ve el cliente en la página después de enviar el pedido.
  mensajeGracias: "¡Gracias por tu compra! Recibimos tu pedido y te confirmamos el total y la entrega por WhatsApp.",
  alias: "Benja.berutti",   // ← alias para transferencias (ej. "benja.berutti"). Vacío = no se muestra.

  instagram: "",   // ← EDITAR, ej: "https://instagram.com/acaciasdequinta"

  // Mientras sea true se avisa que los precios son de ejemplo. Poné false cuando cargues los reales.
  preciosDeEjemplo: true,

  heroImagen: "las acacias logo.png",   // foto de portada (si falta, se ve un fondo verde)
  // "cover" = la imagen llena toda la forma y se recorta (ideal para fotos).
  // "contain" = se ve completa sobre fondo claro (ideal para un logo).
  heroAjuste: "contain",

  /* PRODUCTOS
     precio: número sin signo ni puntos (ej. 1500). Si es 0 no se muestra precio.
     unidad: "kg", "atado" o "unidad".   paso: de cuánto en cuánto suma el botón (0.5 = medio kilo).
     disponible: false oculta el botón y muestra "Sin stock".
     imagen: archivo dentro de la carpeta img/ (si falta, se ve un color de fondo). */
  productos: [
    { id: "lechuga",   nombre: "Lechuga",   unidad: "unidad", precio: 1000, paso: 1,   disponible: true, imagen: "img/lechuga.jpg",   color: "#b7c9a0" },
    { id: "tomate",    nombre: "Tomate",    unidad: "kg",     precio: 2000, paso: 0.5, disponible: true, imagen: "img/tomate.jpg",    color: "#d9a58f" },
    { id: "zanahoria", nombre: "Zanahoria", unidad: "kg",     precio: 1000, paso: 0.5, disponible: true, imagen: "img/zanahoria.jpg", color: "#e0b27a" },
    { id: "acelga",    nombre: "Acelga",    unidad: "atado",  precio: 1200, paso: 1,   disponible: true, imagen: "img/acelga.jpg",    color: "#9db58b" },
    { id: "rucula",    nombre: "Rúcula",    unidad: "atado",  precio: 1000, paso: 1,   disponible: true, imagen: "img/rucula.jpg",    color: "#a9c28f" },
    { id: "zapallito", nombre: "Zapallito", unidad: "kg",     precio: 1800, paso: 0.5, disponible: true, imagen: "img/zapallito.jpg", color: "#b5ca94" },
    { id: "cebolla",   nombre: "Cebolla",   unidad: "kg",     precio: 900,  paso: 0.5, disponible: true, imagen: "img/cebolla.jpg",   color: "#dcc39a" },
    { id: "papa",      nombre: "Papa",      unidad: "kg",     precio: 900,  paso: 0.5, disponible: true, imagen: "img/papa.jpg",      color: "#cdb48f" },
    { id: "morron",    nombre: "Morrón",    unidad: "unidad", precio: 1500, paso: 1,   disponible: true, imagen: "img/morron.jpg",    color: "#d49a8a" },
    { id: "espinaca",  nombre: "Espinaca",  unidad: "atado",  precio: 1200, paso: 1,   disponible: true, imagen: "img/espinaca.jpg",  color: "#8fa97e" }
  ]
};
