# 04 · Personalización y configuración

Esta guía explica cómo adaptar el sitio para el negocio real: cambiar el número ficticio de teléfono/WhatsApp, actualizar colores, banners, productos destacados y ubicación en el mapa.

---

## 1. Cambiar el número de teléfono y WhatsApp

Actualmente el proyecto usa números **ficticios** (`686 555 0100` para farmacia y `686 555 0199` para consultorio). Cuando tengas los números reales, actualízalos en **todos** estos lugares:

| Archivo | Qué cambiar | Para qué sirve |
|---|---|---|
| `store.js` | `const WA = '526865550100';` | Número al que llegan los pedidos del **carrito de compras**. |
| `index.html` | Enlaces `tel:+526865550100`, `https://wa.me/526865550100`, textos visibles `686 555 0100` y los atributos `alt` de las imágenes de horarios. | Footer, botón flotante de WhatsApp y accesibilidad. |
| `medicines.html` | Enlaces `tel:+526865550100` y `https://wa.me/526865550100` en el footer y el botón flotante. | Contacto desde la página del catálogo. |
| `product.html` | Enlace `https://wa.me/526865550100` del botón flotante. | Contacto desde la vista de producto. |

### Formato correcto del número para WhatsApp (`wa.me`)
* Solo dígitos: **código de país + lada + número** (sin `+`, sin espacios ni guiones).
* Ejemplo para México (`52`) + Mexicali (`686`) + 7 dígitos: `526865550100`.

### Tip rápido en VS Code
Presiona `Ctrl + Shift + H` (Buscar y reemplazar en todos los archivos) para buscar `6865550100` y `686 555 0100`, revisar cada coincidencia y reemplazarlas en segundos.

> **Importante sobre imágenes estáticas:** Los archivos `images/banner/hconsulta.png` y `images/banner/fhorario.png` son gráficos PNG. Si contienen teléfonos escritos dentro de la propia imagen, deberás editar o reemplazar esos archivos manualmente.

---

## 2. Cambiar los 4 medicamentos destacados del inicio

Los 4 productos que se muestran en la sección **Medicamentos destacados** de `index.html` se eligen en `main.js` (al final del archivo):

```js
const ids = ['paracetamol-500','ibuprofeno-400','omeprazol-20','naproxeno-250'];
```

Para mostrar otros productos, simplemente cambia esos textos por cualquier `id` válido que exista en `data-medicines.js`.

---

## 3. Cambiar los banners del carrusel promocional

1. Guarda tus nuevos banners en `images/banner/` con nombres claros (por ejemplo: `promo-lunes.png`).
   * **Recomendación:** Usa imágenes horizontales y comprímelas para que pesen menos de 500 KB (así la página carga rápido en celular).
2. Abre `index.html` y busca `<div class="banner__track" id="bannerTrack">`.
3. Cada slide tiene esta estructura:
   ```html
   <figure class="banner__slide">
     <img
       src="images/banner/promo-lunes.png"
       alt="Descripción de la promoción"
       loading="lazy"
     />
   </figure>
   ```
4. Puedes agregar o quitar bloques `<figure>` libremente: `main.js` crea los puntos inferiores y ajusta la navegación automáticamente.

---

## 4. Cambiar colores de la marca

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

Si cambias el código hexadecimal de `--navy` o `--gold`, **todo el sitio** (botones, encabezados, badges y carrito) se actualizará automáticamente sin tener que editar decenas de reglas CSS.

---

## 5. Cambiar la dirección y el mapa de Google Maps

1. Abre `index.html` y `medicines.html`.
2. Actualiza el texto dentro de `<p class="footer__addr">`.
3. Actualiza el atributo `src` del `<iframe>` del mapa reemplazando la dirección codificada después de `?q=`:
   ```html
   src="https://www.google.com/maps?q=TU+DIRECCION+AQUI&output=embed"
   ```
   *(Usa `+` en lugar de espacios).*

---

## 6. Agregar o quitar marcas del carrusel de laboratorios

En `main.js`, busca el arreglo `const brands = [ ... ]`. Cada elemento tiene un nombre y una lista de URLs de respaldo (`srcs`):

```js
{ name: 'Bayer', srcs: [wiki('f/f7/Logo_Bayer.svg'), clearbit('bayer.com')] }
```

Si las imágenes fallan, la tarjeta mostrará automáticamente el nombre de la marca como texto estilizado.

---

**Siguiente guía:** [05 · Flujo de Git y despliegue →](05-flujo-git-y-despliegue.md)
