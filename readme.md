# Prácticas de la Asignatura de Aplicaciones Web
## T.S.U en Desarrollo de Software Multiplataforma
#### Docente: M.T.I. Marco A. Ramírez Hernández

Período: Septiembre - Diciembre 2026
---

# Prácticas de Aplicaciones Web

Este repositorio contiene el desarrollo de las prácticas de maquetación y programación web, orientadas al aprendizaje progresivo de **HTML5**, **CSS3** y **JavaScript (ES6+)**, incluyendo la publicación e integración continua en **GitHub Pages**.

---

## 🎯 Objetivo

Desarrollar habilidades prácticas en el diseño y maquetación de aplicaciones web responsivas e interactivas. El objetivo abarca desde la estructuración de documentos HTML semánticos básicos y avanzados, hasta la implementación de estilos CSS complejos (efectos Parallax, Cards, Flexbox/Grid, animaciones Hover) y lógica dinámica en JavaScript para la gestión de componentes interactivos como carruseles multimedia.

---

## 📝 Descripción del Proyecto

El proyecto está organizado en dos etapas de aprendizaje:

1. **Práctica 02 (`HelloWorld.html`)**: Introducción al lenguaje de marcado HTML5, enfocada en la estructura fundamental del documento `<head>`/`<body>`, alineación de texto y manipulación básica de etiquetas tipográficas.

2. **Práctica 03 (`MiPerfil.html`)**: Aplicación web completa estilo portafolio personal ("Mi Mundo"). Incluye navegación por secciones, integración de iconos vectoriales SVG, componentes tipo tarjeta (cards), efecto Parallax y un carrusel dinámico e interactivo capaz de reproducir audio (`.mp3`), video (`.mp4`) y visualizar documentos (`.pdf`). Finalmente se agregan media queries para hacer responsiva la página web.

---

## 📂 Estructura de Directorios

```text
Practicas_Aplicaciones_Web_251113/
├── README.md
├── Practica02/
│   ├── HelloWorld.html
│   └── mexico.png (imagen del head)
└── Practica03/
    ├── MiPerfil.html
    ├── assets/
    │   ├── images/
    │   │   ├── aspiraciones.jpg
    │   │   ├── ... (10 imágenes en total)
    │   │   └── youtube.webp
    │   └── media/
    │       ├── BarnsCourtney_GlitterAndGold.mp3
    │       ├── Hotel_Transylvania.mp4
    │       └── La_bailarina_de_auschwitz.pdf
    ├── css/
    │   └── styles.css
    └── js/
        └── app.js
```
---

## 💻 Capturas de pantallas
### Práctica 02 - Estructura Básica y Alineaciones
![Práctica 02 - HelloWorld](./Practica03/assets/images/practica02.png)

### Práctica 03 - Vista Página Web
![Práctica 03 - Principal](./Practica03/assets/images/principal.png)
![Práctica 03 - Acerca de mi](./Practica03/assets/images/acercaDeMi.png)
![Práctica 03 - Mis aspiraciones](./Practica03/assets/images/misAspiraciones.png)
![Práctica 03 - Mis hobbies](./Practica03/assets/images/misHobbies.png)
![Práctica 03 - Mis favoritos](./Practica03/assets/images/misFavoritos.png)
![Práctica 03 - Carrusel Favoritos](./Practica03/assets/images/carruselFavoritos.png)
![Práctica 03 - Mis redes sociales y footer](./Practica03/assets/images/redes_footer.png)

---

## 🚀 Pasos para Publicar en GitHub Pages

A continuación se detalla el procedimiento completo para configurar, desplegar y mantener la aplicación web publicada en **GitHub Pages**:

---

### Paso 1: Preparación del Código y Rutas Relativas

Antes de subir el proyecto a GitHub, asegúrate de que todos los enlaces y recursos multimedia estén configurados con **rutas relativas** para evitar errores `404` en el servidor remoto:

1. **Corrección de Rutas**: Sustituye las rutas absolutas (que inician con `/` o `/Practica03/`) por rutas relativas (`./`).
   * **Correcto**: `<script src="./js/app.js"></script>` o `data-src="./assets/media/video.mp4"`
   * **Incorrecto**: `<script src="/Practica03/js/app.js"></script>`
2. **Sensibilidad a Mayúsculas/Minúsculas (*Case-Sensitivity*)**: Verifica que los nombres de carpetas, archivos y extensiones (`.jpg`, `.MP4`, `.pdf`) coincidan exactamente con la declaración en el código HTML/JS.

---

### Paso 2: Envío de Cambios a GitHub

Abre la terminal de tu editor (VS Code) en la raíz del repositorio y ejecuta los siguientes comandos para sincronizar tu código local con el servidor remoto:

```bash
# 1. Agregar todos los archivos modificados al área de preparación
git add .

# 2. Confirmar los cambios con un mensaje descriptivo
git commit -m "Configuración de rutas relativas y archivos multimedia para GitHub Pages"

# 3. Subir los cambios a la rama principal en GitHub
git push origin main
```

### Paso 3: Subir la página en GitHub Pages
1. Ve a la página principal de tu repositorio en GitHub.com.

2. Haz clic en la pestaña Settings (Configuración) ubicada en la barra superior.

3. En el menú lateral izquierdo, selecciona la opción Pages (dentro de la sección Code, planning, and automation).

4. En la sección Build and deployment > Source:

    - Selecciona Deploy from a branch.

    - En la opción Branch, elige la rama main y la carpeta / (root).

    - Haz clic en Save (Guardar).

### Paso 4: Confirmación y Acceso al Sitio Web
1. Espera de 1 a 2 minutos mientras GitHub Actions compila y procesa la publicación en segundo plano.

2. Recarga la página de Settings > Pages.

3. Cuando el despliegue finalice con éxito, aparecerá un recuadro verde indicando:

    Your site is live at https://251113-berthahernandezaranda.github.io/Practicas_Aplicaciones_Web_251113/Practica03/MiPerfil.html

4. Haz clic sobre el enlace para abrir la página en el navegador y verificar que la navegación, el carrusel y los archivos multimedia funcionen correctamente.

---

### Evidencias de GitHub Pages
![Registro satisfactorio en el flujo de Trabajo](./Practica03/assets/images/flujo_GitHub.png)
![Página Web desde GitHub Pages](./Practica03/assets/images/githubPages.png)

---

### URL de Página Web en GitHub Pages
https://251113-berthahernandezaranda.github.io/Practicas_Aplicaciones_Web_251113/Practica03/MiPerfil.html

---
## 💡 Conclusiones sobre los Conocimientos Adquiridos

A lo largo del desarrollo de la **Práctica 02** y la **Práctica 03**, se consolidaron competencias técnicas clave en el desarrollo web *frontend* y en la gestión del ciclo de vida de un proyecto de software:

1. **Estructuración Semántica y Accesibilidad (HTML5)**:
   * Se comprendió la transición desde la maquetación básica de documentos (`<p>`, alineaciones directas) hacia el diseño semántico estructurado (`<header>`, `<nav>`, `<section>`, `<article>`, `<footer>`).
   * Se integraron elementos interactivos y vectoriales (`<svg>`, `<button>`, `<script>`), logrando código más limpio, accesible y fácil de mantener.

2. **Diseño Visual y Experiencia de Usuario (CSS3)**:
   * Se dominó el uso de **Flexbox** para la maquetación responsiva de contenedores y componentes tipo tarjeta (*cards*).
   * Se implementaron efectos visuales avanzados como el **efecto Parallax** (`background-attachment: fixed`), microinteracciones con `:hover` y sombras dinámicas que mejoran la estética del sitio.

3. **Programación Orientada a Eventos y Multimedia (JavaScript ES6)**:
   * Se afianzó la manipulación dinámica del DOM mediante *listeners* de eventos para controlar el comportamiento del carrusel.
   * Se gestionó la carga condicional e interactiva de diversos recursos multimedia (`.mp3`, `.mp4` y `.pdf`) a través de atributos personalizados `data-src`.

4. **Despliegue en Servidores de Producción y Rutas Relativas**:
   * Se identificó la diferencia operativa entre entornos locales (*Windows / Live Server*) y servidores de producción sobre Linux (*GitHub Pages*).
   * Se comprendió la importancia crítica del manejo estricto de **rutas relativas** (`./assets/...` en lugar de rutas absolutas con `/`) y la **sensibilidad a mayúsculas/minúsculas** (*Case-Sensitivity*) para evitar errores `404` en el servidor remoto.

5. **Control de Versiones y Gestión de Historial (Git & GitHub)**:
   * Se reforzó el flujo de trabajo colaborativo y de entregas en Git (uso de ramas, *merges* y despliegue continuo con GitHub Actions/Pages).
   * Se aprendió a resolver bloqueos en los flujos de integración y a corregir errores de rutas manteniendo la estructura del gráfico de *commits* limpia y sin alteraciones en el historial.

---

### Tabla de Prácticas de la Materia

|No. | Nombre  | Descripción  | Potenciador  | Estatus  |
|---|---|---|---|---|
|1.  |Metodología de Evaluación de la materia.| Transcribir en libreta y comprender la metodología y fechas de evaluación de la asignatura.| 5 | 🟢 Concluida |
|2.  |Mi Primer Página Web.| Codificar la primer página web con HTML puro, sin estilos ni funcionalidades.| 10 | 🟢 Concluida |
|3.  |Mi Primer Página Web.| Codificación de primer página web| 30 | 🟢 Concluida |
|4.  |Mi Primer Página Web en GitHub Pages.| Hospedaje de la página web| 10 | 🟢 Concluida |
|5.  |Mi Primer Formulario en GitHub Pages.| Hospedaje de la página web| 10 | 🟢 Concluida |
|6.  |EXTRA:Conclusiones de aprendizaje del CongresoNEXT26| Línea del tiempo| 10 | 🟢 Concluida |