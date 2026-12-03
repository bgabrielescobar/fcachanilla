# 04 · Personalización y configuración

Esta guía explica cómo adaptar el sitio para el negocio real: cambiar el número ficticio de teléfono/WhatsApp, datos legales de COFEPRIS, horarios automáticos, promociones del día, colores y banners.

---

## 1. Cambiar el número de teléfono y WhatsApp

Actualmente el proyecto usa números **ficticios** (`686 555 0100` para farmacia y `686 555 0199` para consultorio). Cuando tengas los números reales, actualízalos en **todos** estos lugares:

| Archivo | Qué cambiar | Para qué sirve |
|---|---|---|
| `store.js` | `STORE_CONFIG.whatsapp: '526865550100'` | Número al que llegan los pedidos del **carrito** y el botón de **enviar receta** desde `product.html`. |
| `index.html` | Enlaces `tel:+526865550100`, `https://wa.me/526865550100` (header, bloque de receta, footer y botón flotante), textos visibles y atributos `alt`. | Contacto general y envío de foto de receta. |
| `medicines.html` | Enlaces `tel:+526865550100` y `https://wa.me/526865550100` (header, footer y botón flotante). | Contacto desde el catálogo. |
| `product.html` | Enlaces `https://wa.me/526865550100` (header y botón flotante). | Contacto desde la vista de producto. |

### Formato correcto del número para WhatsApp (`wa.me`)
* Solo dígitos: **código de país + lada + número** (sin `+`, sin espacios ni guiones).
* Ejemplo para México (`52`) + Mexicali (`686`) + 7 dígitos: `526865550100`.

### Tip rápido en VS Code
Presiona `Ctrl + Shift + H` (Buscar y reemplazar en todos los archivos) para buscar `6865550100` y `686 555 0100`, revisar cada coincidencia y reemplazarlas en segundos.

> **Importante sobre imágenes estáticas:** Los archivos `images/banner/hconsulta.png` y `images/banner/fhorario.png` son gráficos PNG. Si contienen teléfonos escritos dentro de la propia imagen, deberás editar o reemplazar esos archivos manualmente.

---

## 2. Completar el Aviso Sanitario (COFEPRIS)

En el pie de página de `index.html`, `medicines.html` y `product.html` existe el bloque `<div class="footer__legal">` con campos de ejemplo:

```html
Responsable Sanitario: Q.F.B. [Nombre por definir] · Céd. Prof. [0000000] ·
Aviso de Funcionamiento COFEPRIS: [Folio por definir]
```

Antes de publicar la farmacia en producción, reemplaza esos corchetes por el nombre real del Responsable Sanitario, su cédula profesional y el número de Aviso de Funcionamiento / Licencia Sanitaria.

---

## 3. Editar horarios en vivo y promociones del día

Todo se configura en el objeto `STORE_CONFIG` al inicio de **`store.js`**:

```js
const STORE_CONFIG = {
  whatsapp: '526865550100',
  timeZone: 'America/Tijuana', // Hora oficial de Mexicali / Baja California
  pharmacyHours: [{ open: 8 * 60, close: 22 * 60 }], // 8:00 AM - 10:00 PM
  clinicHours: [
    { open: 9 * 60, close: 15 * 60 },  // 9:00 AM - 3:00 PM
    { open: 17 * 60, close: 21 * 60 }, // 5:00 PM - 9:00 PM
  ],
  dailyPromos: {
    0: '¡Domingo Familiar · Ofertas especiales todo el día!',
    1: '¡Hoy es Lunes de Ofertas Exclusivas en Farmacias Cachanilla!',
    // ...
  },
};
```

* Los horarios se escriben en **minutos desde medianoche** (ej: `8 * 60` = 8:00 AM, `22 * 60` = 10:00 PM).
* El indicador de **Abierto / Cerrado** se actualiza automáticamente cada minuto usando la hora de Mexicali.
* `dailyPromos` usa los días `0` (Domingo) a `6` (Sábado) para cambiar el texto de la barra dorada superior automáticamente.

---

## 4. Cambiar los 4 medicamentos destacados del inicio

Los 4 productos que se muestran en la sección **Medicamentos destacados** de `index.html` se eligen en `main.js` (al final del archivo):

```js
const ids = ['paracetamol-500','ibuprofeno-400','omeprazol-20','naproxeno-250'];
```

Para mostrar otros productos, cambia esos textos por cualquier `id` válido que exista en `medicines.json` / `data-medicines.js`.

---

## 5. Cambiar los banners del carrusel promocional

1. Guarda tus nuevos banners en `images/banner/` con nombres claros (por ejemplo: `promo-lunes.webp`).
   * **Recomendación:** Usa imágenes horizontales en formato WebP o JPEG optimizado (idealmente menores a 300 KB para carga rápida en móvil).
2. Abre `index.html` y busca `<div class="banner__track" id="bannerTrack">`.
3. Agrega o quita bloques `<figure class="banner__slide">`: `main.js` crea los puntos inferiores y ajusta la navegación automáticamente.

---

## 6. Cambiar colores de la marca

Todos los colores principales están centralizados al inicio de `styles.css` dentro de `:root`:

```css
:root{
  --navy:      #16357e;   /* Azul principal */
  --navy-dark: #0e2456;   /* Azul oscuro (navbar y footer) */
  --blue:      #2456b8;   /* Azul de acento y hover */
  --gold:      #f4a01e;   /* Dorado/naranja de promociones */
  --gold-dark: #e08a0a;   /* Dorado oscuro */
  --green:     #38a85a;   /* Verde de ahorro y confirmación */
}
```

---

## 7. Cambiar dirección, mapa y preguntas frecuentes (FAQ)

* **Dirección y mapa:** Edita `<p class="footer__addr">` y el parámetro `?q=` del `<iframe>` de Google Maps en `index.html` y `medicines.html`.
* **Preguntas frecuentes (FAQ):** Edita o agrega bloques `<details class="faq__item">` en la sección `#preguntas-frecuentes` de `index.html`.

---

**Siguiente guía:** [05 · Flujo de Git y despliegue →](05-flujo-git-y-despliegue.md)
