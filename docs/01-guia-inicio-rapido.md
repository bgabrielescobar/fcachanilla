# 01 · Guía de inicio rápido (para desarrolladores JR)

Esta guía te lleva desde cero hasta tener el proyecto corriendo en tu computadora y ver tus primeros cambios en el navegador.

---

## 1. Requisitos previos

No necesitas instalar Node.js, npm, React ni bases de datos para correr este sitio. Solo necesitas:

1. **Un navegador moderno:** Chrome, Edge o Firefox.
2. **Visual Studio Code (VS Code):** Editor de código gratuito ([code.visualstudio.com](https://code.visualstudio.com/)).
3. **Git:** Para descargar el proyecto y guardar versiones de tus cambios ([git-scm.com](https://git-scm.com/)).
4. **Extensión Live Server en VS Code** *(opcional, pero muy recomendada)*:
   * Abre VS Code.
   * Haz clic en el ícono de **Extensiones** (barra lateral izquierda, o presiona `Ctrl + Shift + X`).
   * Busca `Live Server` (autor: *Ritwick Dey*) y haz clic en **Install**.

---

## 2. Descargar (clonar) el repositorio

Abre la terminal (PowerShell en Windows, Terminal en Mac/Linux) en la carpeta donde guardas tus proyectos y ejecuta:

```bash
git clone https://github.com/bgabrielescobar/fcachanilla.git
cd fcachanilla
```

Para abrir la carpeta directo en VS Code:

```bash
code .
```

**Cómo verificar este paso:** En el panel izquierdo de VS Code deberías ver los archivos `index.html`, `medicines.html`, `product.html`, `store.js`, `medicines.json` y las carpetas `images/` y `docs/`.

---

## 3. Cómo abrir y ejecutar el proyecto

Tienes **dos formas** de abrir el sitio. Como desarrollador, te conviene conocer la diferencia:

### Forma 1: Con servidor local (Recomendada)

Usa cualquiera de estas opciones:

* **Con VS Code + Live Server:** Haz clic derecho sobre `index.html` → **Open with Live Server**. Se abrirá una URL parecida a `http://127.0.0.1:5500/index.html`.
* **Con Python (si lo tienes instalado):**
  ```bash
  python -m http.server 8000
  ```
  Luego abre `http://localhost:8000` en tu navegador.
* **Con Node.js (si lo tienes instalado):**
  ```bash
  npx serve .
  ```

**¿Por qué es mejor usar servidor local?**
Porque el navegador permite hacer `fetch('medicines.json')` sin bloqueos de seguridad (*CORS*) y Live Server recarga la página automáticamente cada vez que guardas un archivo.

### Forma 2: Doble clic en `index.html` (`file://`)

Puedes abrir `index.html` haciendo doble clic desde el explorador de archivos.

* **¿Qué pasa internamente?** Cuando abres un archivo local (`file:///...`), el navegador bloquea `fetch('medicines.json')` por seguridad.
* **¿Por qué sigue funcionando este proyecto?** Porque `store.js` detecta ese error y automáticamente carga el respaldo `window.MEDICINES` que vive en `data-medicines.js`.

```text
Navegador solicita los medicamentos (loadMedicines en store.js)
   ├── ¿Hay servidor local / internet? ──▶ Carga medicines.json ✅
   └── ¿Se abrió con doble clic (file://)? ──▶ Usa window.MEDICINES de data-medicines.js ✅
```

> **Regla importante:** Debido a este mecanismo, cada vez que edites un medicamento debes actualizar **ambos archivos**: `medicines.json` y `data-medicines.js`.

---

## 4. Checklist de verificación inicial

Antes de empezar a modificar código, confirma que todo funcione bien:

- [ ] **Inicio (`index.html`):** El carrusel de promociones cambia cada 5 segundos y las flechas `‹` / `›` funcionan.
- [ ] **Destacados:** Aparecen 4 medicamentos con fotografías reales de pastillas.
- [ ] **Buscador:** Escribe `paracetamol` en la barra superior y presiona `Enter`. Debe llevarte a `medicines.html?q=paracetamol` mostrando el resultado.
- [ ] **Filtros (`medicines.html`):** Haz clic en los botones de categoría (*Antibiótico*, *Antialérgico*, etc.) y comprueba que el contador de productos cambie.
- [ ] **Detalle (`product.html`):** Haz clic en cualquier medicamento. Debe abrir su ficha con precio, descripción y miniaturas de fotos.
- [ ] **Carrito:** Haz clic en **Agregar**, abre el carrito flotante (botón azul abajo a la derecha), cambia cantidades (`+` / `−`) y verifica que el total se recalcule.
- [ ] **Consola limpia:** Presiona `F12` en el navegador → pestaña **Console**. No debe haber errores en rojo.

---

**Siguiente guía:** [02 · Arquitectura y mapa de archivos →](02-arquitectura-y-archivos.md)
