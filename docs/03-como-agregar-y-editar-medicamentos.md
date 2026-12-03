# 03 · Cómo agregar y editar medicamentos

En este proyecto no hay base de datos: todo el catálogo vive en archivos de texto estructurados. Esta guía te muestra cómo agregar, editar o eliminar productos de forma segura sin romper la página.

---

## Regla de oro antes de empezar

El catálogo tiene **dos archivos** que siempre deben tener exactamente los mismos productos:

1. **`medicines.json`** — Fuente oficial que lee el sitio cuando corre en un servidor web (Live Server, GitHub Pages, Vercel, hosting).
2. **`data-medicines.js`** — Copia en formato JavaScript (`window.MEDICINES = [...]`) para que la página siga funcionando si alguien abre `index.html` con doble clic (`file://`).

> Si solo editas `medicines.json` y olvidas `data-medicines.js`, la vista sin servidor local (`file://`) podría mostrar precios viejos o no encontrar el producto nuevo.

---

## 1. Estructura de un medicamento

Cada medicamento es un objeto con las siguientes propiedades:

| Campo | Tipo | Obligatorio | Descripción y ejemplo |
|---|---|---|---|
| `id` | `string` | Sí | Identificador único en minúsculas, sin espacios ni acentos. Se usa en la URL (`product.html?id=...`) y en el carrito. Ej: `"diclofenaco-100"` |
| `name` | `string` | Sí | Nombre visible del medicamento y dosis. Ej: `"Diclofenaco 100 mg"` |
| `activeIngredient` | `string` | Recomendado | Sustancia activa (principio activo) que se muestra en la tarjeta y en la ficha del producto, y permite buscar por compuesto. Ej: `"Diclofenaco sódico"` |
| `aliases` | `string[]` | Opcional | Nombres comerciales equivalentes o síntomas comunes para ayudar al buscador (sin mostrarse como texto extra). Ej: `["Voltaren", "Cataflam", "dolor muscular"]` |
| `brand` | `string` | Sí | Marca o laboratorio. Ej: `"Genérico"` o `"Bayer"` |
| `category` | `string` | Sí | Categoría para los filtros. Si escribes una nueva, aparece automáticamente como chip en `medicines.html`. Ej: `"Antiinflamatorio (AINE)"` |
| `price` | `number` | Sí | Precio actual (sin signo `$`, usa punto decimal). Ej: `49.50` |
| `oldPrice` | `number` o `null` | Sí | Precio anterior si tiene descuento. El sitio calcula automáticamente el porcentaje (`-20%`) y lo incluye en el filtro **Solo ofertas**. Pon `null` si no tiene oferta. |
| `presentation` | `string` | Sí | Contenido del empaque. Ej: `"Caja con 20 tabletas"` |
| `prescription` | `boolean` | Sí | `true` si requiere receta médica (muestra etiqueta amarilla, aviso de receta en carrito/detalle y botón para enviar foto de receta por WhatsApp), `false` si es de venta libre. |
| `color` | `string` | Sí | Color hexadecimal usado solo si falla la imagen real y se muestra el SVG de respaldo. Ej: `"#2456b8"` |
| `description` | `string` | Sí | Descripción breve y clara para el cliente. |
| `images` | `string[]` | Sí | Lista de URLs o rutas locales con fotografías reales del producto (solo pastillas/tabletas/cápsulas). |

---

## 2. Paso a paso: agregar un medicamento nuevo

Supongamos que quieres agregar **Diclofenaco 100 mg**.

### Paso 1: Edita `medicines.json`
1. Abre `medicines.json`.
2. Ve al final del archivo, justo antes del corchete de cierre `]`.
3. Coloca una **coma `,`** después de la llave `}` del último medicamento actual.
4. Pega el nuevo objeto en formato JSON válido:

```json
  ,
  {
    "id": "diclofenaco-100",
    "name": "Diclofenaco 100 mg",
    "activeIngredient": "Diclofenaco sódico",
    "aliases": ["Voltaren", "Cataflam", "lumbalgia", "dolor muscular"],
    "brand": "Genérico",
    "category": "Antiinflamatorio (AINE)",
    "price": 49.00,
    "oldPrice": 62.00,
    "presentation": "Caja con 20 tabletas",
    "prescription": false,
    "color": "#c0392b",
    "description": "Analgésico y antiinflamatorio indicado para dolores musculares, articulares y lumbalgias.",
    "images": [
      "https://commons.wikimedia.org/wiki/Special:FilePath/Diclofenac_tablets.jpg?width=960"
    ]
  }
```

### Paso 2: Copia el mismo producto a `data-medicines.js`
1. Abre `data-medicines.js`.
2. Pon una coma `,` al final del último elemento dentro de `window.MEDICINES = [ ... ];`.
3. Agrega el mismo objeto con exactamente los mismos valores (`id`, `activeIngredient`, `aliases`, `price`, `images`, etc.).

### Paso 3: Valida que no haya errores de sintaxis
Un solo error (como olvidar una coma o dejar una coma sobrante antes de `]`) hará que el catálogo no cargue.

Puedes verificarlo rápidamente desde la terminal:

* **Con Node.js:**
  ```bash
  node -e "JSON.parse(require('fs').readFileSync('medicines.json', 'utf8')); console.log('medicines.json OK')"
  node --check data-medicines.js
  ```
* **Con PowerShell (Windows):**
  ```powershell
  Get-Content medicines.json -Raw | ConvertFrom-Json | Measure-Object
  ```
  Si el JSON es válido, te dirá cuántos medicamentos contiene (`Count`).

### Paso 4: Prueba en el navegador
1. Recarga `medicines.html`.
2. Verifica que el contador total haya subido en +1.
3. Prueba buscarlo tanto por su nombre (`diclofenaco`), por sustancia activa o por alguno de sus `aliases` (ej. `voltaren`).
4. Entra a su detalle, revisa que aparezcan los medicamentos relacionados abajo y agrégalo al carrito.

---

## 3. Cómo usar imágenes reales de pastillas

Todas las fotos del catálogo son **fotografías reales de pastillas, tabletas o cápsulas** (sin cajas ni frascos) obtenidas de **Wikimedia Commons** (licencia libre).

### Opción A: Usar una foto de Wikimedia Commons
1. Busca el medicamento en [commons.wikimedia.org](https://commons.wikimedia.org/) (por ejemplo: `Diclofenac tablets` o `Ibuprofen pills`).
2. Abre la página del archivo (su URL termina en `File:Nombre_del_archivo.jpg`).
3. Copia el nombre exacto después de `File:` y arma la URL así:
   ```text
   https://commons.wikimedia.org/wiki/Special:FilePath/Nombre_del_archivo.jpg?width=960
   ```
   `Special:FilePath` redirige automáticamente a la imagen real en tamaño optimizado (`960px`).

### Opción B: Usar una foto propia guardada en el repositorio
1. Guarda la foto (preferiblemente cuadrada `1:1` y menor a 300 KB) dentro de una carpeta, por ejemplo `images/products/diclofenaco.jpg`.
2. En el campo `"images"` escribe la ruta relativa:
   ```json
   "images": [
     "images/products/diclofenaco.jpg"
   ]
   ```

---

## 4. Errores comunes que le pasan a todo JR (y cómo evitarlos)

* **Coma final en JSON:** En JSON **NO** está permitida una coma antes de `}` o `]`.
  * Mal: `"images": ["foto.jpg",]`
  * Bien: `"images": ["foto.jpg"]`
* **Comillas simples en JSON:** En `medicines.json` siempre usa **comillas dobles `"`** tanto en las llaves como en los textos.
* **IDs repetidos:** Si dos medicamentos tienen el mismo `id`, el carrito y `product.html` siempre abrirán el primero.
* **Olvidar `data-medicines.js`:** Recuerda mantener ambos archivos iguales para que abrir el sitio directo con doble clic (`file://`) funcione igual que en internet.

---

**Siguiente guía:** [04 · Personalización y configuración →](04-personalizacion-y-configuracion.md)
