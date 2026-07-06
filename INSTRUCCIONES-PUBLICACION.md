# Publicar la landing "Informe VISA" en GitHub Pages

Esta carpeta (`LANDING-WEB`) es un sitio estático: no necesita instalación ni build,
solo subir los archivos tal cual.

⚠️ Antes de subir: la carpeta pesa unos 45-50 MB (sobre todo por los audios del
podcast y el PDF de lectura fácil). GitHub lo admite sin problema, pero usa el
**método con Git (Opción B)** si la subida por navegador te da error de tamaño.

## Opción A — Sin usar terminal (más sencilla)

1. Entra en [github.com](https://github.com) y crea una cuenta gratuita si no tienes.
2. Botón **New repository** → nombre, por ejemplo `informe-visa-almeria` →
   márcalo como **Público** → **Create repository** (no añadas README).
3. En la página del repo, pulsa **uploading an existing file**.
4. Arrastra el **contenido** de esta carpeta (no la carpeta en sí):
   `index.html`, `assets/`, `media/`, `trivial/`, este mismo archivo, etc.
5. **Commit changes**.
6. Ve a **Settings → Pages**. En "Source" elige **Deploy from a branch**,
   rama `main`, carpeta `/ (root)` → **Save**.
7. En 1-2 minutos tu landing estará publicada en:
   `https://TU-USUARIO.github.io/informe-visa-almeria/`

Si algún archivo (el PDF de lectura fácil, ~24 MB) da error al subirlo desde el
navegador, usa la Opción B.

## Opción B — Con Git (recomendable por el tamaño de los archivos)

Necesitas tener [Git](https://git-scm.com/downloads) instalado.

```bash
cd "ruta/a/LANDING-WEB"
git init
git add .
git commit -m "Landing Informe VISA - Ayuntamiento de Almería"
git branch -M main
git remote add origin https://github.com/TU-USUARIO/informe-visa-almeria.git
git push -u origin main
```

Después, igual que en la Opción A: **Settings → Pages → Deploy from a branch →
main → / (root) → Save**.

## Notas

- El Trivial (`trivial/index.html`) ya está preparado para publicarse igual;
  al subir toda la carpeta queda accesible en `.../trivial/` sin tocar nada.
- Para actualizar el informe en inglés más adelante, sustituye el archivo
  correspondiente dentro de `media/informes/` (o añade
  `informe-visa-2024-english.pdf` y actualiza el enlace en `index.html`,
  sección "Descarga los informes") y vuelve a subir los cambios.
- Dominio propio: tanto GitHub Pages como Netlify/Vercel permiten conectar un
  dominio personalizado desde su configuración si el Ayuntamiento quiere una
  URL propia antes de integrarlo en `aytoalmeria.es`.
- Alternativa sin Git ni GitHub: arrastrar la carpeta a
  [app.netlify.com/drop](https://app.netlify.com/drop) publica el sitio al
  instante con un enlace temporal.
