# 02 · Arquitectura y mapa de archivos

Esta guía explica **cómo está organizado el código**, qué hace cada archivo y cómo se comunican las páginas entre sí. No usa frameworks ni compiladores: todo lo que lees en los archivos es exactamente lo que ejecuta el navegador.

---

## 1. Principio de organización

El proyecto sigue una separación sencilla de responsabilidades:

* **HTML (`*.html`):** Define la estructura y el contenido visible de cada página.
* **CSS (`*.css`):** Define colores, tipografías, tamaños y diseño responsivo para celular y escritorio.
* **JavaScript (`*.js`):** Controla la interactividad (carrusel, filtros, carrito, navegación).
* **Datos (`medicines.json` y `data-medicines.js`):** Guardan la información de los medicamentos separada del diseño, para que puedas cambiar precios o productos sin tocar HTML.

> **Convención de idioma del repositorio:** Los nombres de archivos, clases CSS, variables y comentarios técnicos están en **inglés**, mientras que todo el texto que ve el cliente final está en **español**.

---

## 2. Qué hace cada archivo

### Páginas HTML

| Archivo | Propósito | Scripts que carga (en orden) |
|---|---|---|
| `index.html` | Página de inicio: banners, 4 destacados, marcas, Quiénes Somos, horarios y mapa. | `data-medicines.js` → `store.js` → `main.js` |
| `medicines.html` | Catálogo completo con buscador en vivo y filtros por categoría. | `data-medicines.js` → `store.js` → `catalog.js` |
| `product.html` | Ficha detallada de un medicamento específico (leído por `?id=` en la URL). | `data-medicines.js` → `store.js` → `catalog.js` |

> **Ojo con el orden de los `<script>`:** `data-medicines.js` debe ir primero (define `window.MEDICINES`), luego `store.js` (define las funciones compartidas y el carrito) y al final el script específico de cada página (`main.js` o `catalog.js`). Si cambias ese orden, aparecerán errores de `is not defined`.

---

### Hojas de estilo CSS

| Archivo | Qué estiliza |
|---|---|
| `styles.css` | Variables globales de color (`:root`), barra superior, encabezado, buscador, barra de navegación, carrusel de promociones, marquesina de marcas, sección *Quiénes Somos*, horarios, footer y botón flotante de WhatsApp. |
| `catalog.css` | Cuadrícula de tarjetas de medicamentos (`.card`), chips de filtro, vista de detalle de producto (`.pd`), botón flotante del carrito (`.cartbtn`) y panel lateral del carrito (`.cart`). |

---

### Archivos JavaScript

#### `store.js` — El núcleo compartido
Se carga en **las 3 páginas** y se encarga de:
1. **Número de WhatsApp (`WA`):** Constante al inicio del archivo que define a qué número se envían los pedidos del carrito.
2. **Carga de datos (`loadMedicines`, `medById`):** Intenta leer `medicines.json` con `fetch`; si falla (por ejemplo en `file://`), usa `window.MEDICINES`.
3. **Utilidades (`money`, `esc`, `getParam`):**
   * `money(28.5)` devuelve `"$28.50"`.
   * `esc(texto)` escapa `<`, `>` y `&` para evitar errores de HTML o inyección XSS.
   * `getParam('id')` lee parámetros de la URL (como `?id=paracetamol-500`).
4. **Imágenes (`productImg`, `viewsOf`, `svgImg`):**
   * `productImg(med, 0)` devuelve la primera foto real del medicamento.
   * `viewsOf(med)` devuelve la lista de fotos reales para la galería de `product.html`.
   * `svgImg(med)` genera una imagen SVG de emergencia si el usuario está sin internet o una URL externa falla (`onerror`).
5. **Tarjetas (`cardHTML`):** Genera el HTML de cada tarjeta de producto (reutilizado en `index.html` y `medicines.html`).
6. **Carrito de compras (`mountCart`, `addToCart`, `setQty`, `renderCart`, `whatsappMessage`):**
   * Crea automáticamente el botón flotante y el panel lateral del carrito en todas las páginas.
   * Guarda el carrito en el navegador con `localStorage` bajo la clave `'cachanilla_cart'`, así el pedido no se pierde al cambiar de página.
   * Usa **delegación de eventos** (`document.addEventListener('click', ...)`): cualquier botón con `data-add="id-del-producto"` agrega ese medicamento al carrito automáticamente.
7. **Inicio común (`DOMContentLoaded`):** Coloca el año actual en el footer (`#year`), activa el botón del menú móvil (`#navToggle`) y monta el carrito.

#### `main.js` — Solo para `index.html`
* Cierra el menú móvil cuando haces clic en un enlace.
* Resalta el enlace activo en el menú según la sección en pantalla al hacer scroll.
* Controla el carrusel de banners (`goTo`, flechas, puntos indicadores y temporizador de 5 segundos).
* Genera el carrusel infinito de marcas (duplica la lista `brands` para que el desplazamiento no tenga saltos).
* Redirige el buscador principal hacia `medicines.html?q=termino`.
* Renderiza los **4 medicamentos destacados** elegidos por su `id`.

#### `catalog.js` — Para `medicines.html` y `product.html`
* `initCatalog()`: Solo se ejecuta si existe `#catalogGrid` (en `medicines.html`). Crea los botones de categoría automáticamente a partir de los datos, lee `?q=` si vienes del buscador y filtra en tiempo real mientras escribes.
* `initProduct()`: Solo se ejecuta si existe `#productDetail` (en `product.html`). Busca el medicamento según `?id=`, arma la galería de miniaturas y actualiza el `<title>` de la pestaña.

---

## 3. Cómo viaja la información entre páginas

```text
[index.html]
   │
   ├── Usuario busca "ibuprofeno" ──▶ redirige a ──▶ [medicines.html?q=ibuprofeno]
   │                                                        │
   ├── Usuario hace clic en una tarjeta ────────────────────┴──▶ [product.html?id=ibuprofeno-400]
   │                                                                       │
   └── Usuario presiona "🛒 Agregar" en cualquier página ──────────────────┘
                 │
                 ▼
        localStorage ("cachanilla_cart")
                 │
                 ▼
        Botón "Enviar pedido por WhatsApp" ──▶ https://wa.me/526865550100?text=...
```

---

**Siguiente guía:** [03 · Cómo agregar y editar medicamentos →](03-como-agregar-y-editar-medicamentos.md)
