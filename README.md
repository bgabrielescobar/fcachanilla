# Farmacias Cachanilla — Sitio Web y Catálogo con Pedidos por WhatsApp

Sitio web estático construido con **HTML, CSS y JavaScript puro (sin frameworks ni pasos de compilación)** para **Farmacias Cachanilla**. Incluye página de inicio con promociones, catálogo de medicamentos filtrable, vista detallada de cada producto y carrito de compras que envía el pedido armado por WhatsApp.

> **Aviso de entorno de pruebas:** Todos los teléfonos y enlaces de WhatsApp en el código usan números ficticios (`686 555 0100` y `686 555 0199`). Revisa la [Guía de personalización](docs/04-personalizacion-y-configuracion.md) antes de publicar en producción.

---

## ¿Qué incluye el proyecto?

* **Página de inicio (`index.html`):** Barra superior de ofertas, buscador principal, menú responsivo, carrusel automático de banners promocionales, 4 medicamentos destacados, carrusel infinito de laboratorios, sección *Quiénes Somos*, horarios y pie de página con Google Maps.
* **Catálogo completo (`medicines.html`):** Búsqueda en tiempo real por nombre, categoría o marca, más botones de filtro (*chips*) por categoría.
* **Detalle del producto (`product.html`):** Galería con fotografías reales de pastillas/tabletas/cápsulas, indicador de receta médica o venta libre, cálculo automático de ahorro y botón para agregar al carrito.
* **Carrito flotante por WhatsApp (`store.js`):** Guarda los productos en `localStorage`, permite sumar/restar/eliminar cantidades y genera un mensaje listo para enviar por WhatsApp.

---

## Inicio rápido (en menos de 2 minutos)

### Opción A — La más rápida (sin instalar nada)
1. Descarga o clona este repositorio.
2. Haz doble clic sobre `index.html` para abrirlo en tu navegador.
3. El sitio funcionará incluso desde `file://` gracias al archivo de respaldo `data-medicines.js`.

### Opción B — Recomendada para desarrollar (con servidor local)
Si usas **Visual Studio Code**:
1. Instala la extensión **Live Server**.
2. Abre la carpeta del proyecto en VS Code.
3. Haz clic derecho en `index.html` y elige **Open with Live Server**.

---

## Estructura del repositorio

```text
fcachanilla/
├── index.html              # Página principal
├── medicines.html          # Catálogo completo con buscador y filtros
├── product.html            # Detalle individual de un medicamento (?id=...)
├── styles.css              # Estilos globales (header, banner, marcas, footer)
├── catalog.css             # Estilos del catálogo, vista de producto y carrito
├── main.js                 # Lógica exclusiva de index.html (carrusel, marcas, destacados)
├── catalog.js              # Lógica de medicines.html y product.html
├── store.js                # Módulo compartido: carga de datos, tarjetas, carrito y WhatsApp
├── medicines.json          # Fuente principal de datos del catálogo (JSON)
├── data-medicines.js       # Copia en JS de medicines.json para funcionar en file://
├── images/                 # Logo, respaldo SVG y banners promocionales
│   ├── fcachanilla.png
│   ├── logo.svg
│   ├── LEEME.txt
│   └── banner/
└── docs/                   # Guías paso a paso pensadas para desarrolladores Junior
    ├── 01-guia-inicio-rapido.md
    ├── 02-arquitectura-y-archivos.md
    ├── 03-como-agregar-y-editar-medicamentos.md
    ├── 04-personalizacion-y-configuracion.md
    └── 05-flujo-git-y-despliegue.md
```

---

