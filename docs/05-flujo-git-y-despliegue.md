# 05 · Flujo de trabajo con Git y despliegue

Si eres desarrollador Junior, seguir un flujo ordenado con Git evita que sobrescribas código por accidente y te permite publicar el sitio gratis en internet en pocos minutos.

---

## 1. Flujo diario recomendado con Git

En lugar de hacer cambios arriesgados directamente sobre `main`, acostúmbrate a trabajar en una rama nueva por cada tarea:

### Paso 1: Asegúrate de tener la versión más reciente
```bash
git checkout main
git pull origin main
```

### Paso 2: Crea una rama descriptiva
Usa prefijos claros como `feat/` (nueva función), `fix/` (corrección), `docs/` (documentación) o `catalog/` (cambios de productos):

```bash
git checkout -b catalog/agregar-diclofenaco
```

### Paso 3: Revisa qué archivos modificaste
```bash
git status
git diff
```

### Paso 4: Guarda tus cambios en un commit claro
```bash
git add medicines.json data-medicines.js
git commit -m "catalog: agrega Diclofenaco 100 mg con foto real de tabletas"
```

### Paso 5: Sube tu rama a GitHub
```bash
git push -u origin catalog/agregar-diclofenaco
```

### Paso 6: Abre un Pull Request (PR)
1. Entra a tu repositorio en GitHub.
2. Verás un aviso amarillo con el botón **Compare & pull request**.
3. Describe brevemente qué cambiaste y cómo lo probaste en tu navegador.
4. Una vez revisado, haz clic en **Merge pull request** para unirlo a `main`.

---

## 2. Qué NO debes subir al repositorio

* Contraseñas, tokens o llaves de API.
* Teléfonos personales privados si el repositorio es público.
* Imágenes gigantes sin comprimir (por ejemplo, fotos de 5–10 MB que ralentizan el sitio).
* Archivos temporales del sistema operativo (`.DS_Store`, `Thumbs.db`).

---

## 3. Cómo publicar el sitio gratis en internet

Como este es un proyecto estático (solo HTML, CSS y JS), puedes alojarlo gratis sin configurar servidores.

### Opción A: GitHub Pages (la más directa)
1. Abre el repositorio en GitHub.
2. Ve a **Settings** → menú izquierdo **Pages**.
3. En **Build and deployment**:
   * **Source:** `Deploy from a branch`
   * **Branch:** `main` y carpeta `/ (root)`
4. Haz clic en **Save**.
5. Espera 1–2 minutos y recarga la página: GitHub te mostrará el enlace público (algo como `https://bgabrielescobar.github.io/fcachanilla/`).

Cada vez que hagas `push` a `main`, el sitio se actualizará solo.

### Opción B: Vercel
1. Entra a [vercel.com](https://vercel.com/) e inicia sesión con tu cuenta de GitHub.
2. Haz clic en **Add New… → Project**.
3. Selecciona el repositorio `fcachanilla`.
4. No necesitas configurar comando de *Build* ni carpeta de salida (déjalo en valores por defecto, es sitio estático).
5. Haz clic en **Deploy**.

En menos de un minuto tendrás un dominio `https://...vercel.app` con HTTPS automático y despliegues en cada Pull Request.

---

## 4. Verificación final después de publicar

Cuando abras tu sitio publicado:
1. Abre la página en una ventana en modo incógnito para asegurarte de que no estás viendo caché viejo.
2. Revisa que todas las fotos reales de pastillas carguen correctamente en `medicines.html` y `product.html`.
3. Prueba el sitio en tamaño celular (en Chrome: `F12` → ícono de celular `Toggle device toolbar`).
4. Haz una prueba del carrito hasta el botón de WhatsApp y verifica que el texto del pedido se genere bien.
