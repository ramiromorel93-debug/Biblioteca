# TP3 - Helenic Works API REST

## Grupo e Integrantes
- **Grupo:** 15
- **Integrantes:**
  - Joaquin Pelizza
  - Ramiro Morel
  - Integrante 3
  - Integrante 4
  - Integrante 5
  - Integrante 6

## Descripción del Proyecto
Helenic Works es una aplicación web para un gimnasio. Este trabajo práctico agrega un backend con Node.js y Express que expone una API REST, reemplazando los datos estáticos del TP1 por datos dinámicos obtenidos desde el servidor.

**Enlaces de despliegue:**
- **Frontend:** [https://joacopelizza.github.io/TP3-Helenic-Works](https://joacopelizza.github.io/TP3-Helenic-Works)
- **Backend (API):** [https://tp3-helenic-works.onrender.com](https://tp3-helenic-works.onrender.com)

## 🆕 Últimas Actualizaciones

En las últimas versiones se han implementado mejoras fundamentales para la robustez y legibilidad del código:
- **Documentación de Código:** Se añadieron comentarios detallados y explicativos línea por línea en los archivos clave del frontend (`index.html`) y backend (`app.js`, `routes/servicios.js`, `routes/equipo.js`, `routes/usuarios.js`) para comprender fácilmente la funcionalidad de la API.
- **Validaciones en el Backend:** 
  - Se implementó la verificación obligatoria de credenciales (`email` y `password`) en la ruta de inicio de sesión (`POST /login`), incluyendo el chequeo de formato del correo electrónico mediante expresiones regulares.
  - Se añadieron validaciones de `ID` en las rutas dinámicas (`GET /:id`) para evitar caídas del servidor ante ingresos no numéricos.
- **Corrección de Diseño UI:** Se resolvieron conflictos de fusión (merge conflicts) en `css/style.css` que rompían la estructura visual de la página principal.

## Metodología de Trabajo con Git y GitHub
Se trabajó con ramas (branches) por integrante. Cada integrante creó su propia rama, realizó sus commits allí y luego hizo un *Pull Request* para integrar el código a la rama `main`.

## Distribución de Archivos entre Integrantes

| Integrante | Archivos |
| ---------- | -------- |
| **Joaquin Pelizza** | `app.js`, `models/server.js`, `routes/servicios.js`, `data/servicios.json` |
| **Ramiro Morel** | `routes/equipo.js`, `data/equipo.json` |
| **Integrante 3** | `routes/usuarios.js`, `data/usuarios.json` |
| **Integrante 4** | `pages/servicios.html` |
| **Integrante 5** | `pages/equipo.html` |
| **Integrante 6** | `README.md`, `.gitignore`, `.env` |
