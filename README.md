<div align="center">

# Proteína Vainilla 1 kg — Landing Page

---

**Landing page responsiva de producto para "Proteína Vainilla 1 kg" ($599 MXN), desarrollada con HTML5 semántico, Tailwind CSS v4, JavaScript vanilla y Vite.**

![HTML5](https://img.shields.io/badge/HTML5-Sem%C3%A1ntico-E34F26?style=flat-square&logo=html5&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-v4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6%2B-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-7.x-646CFF?style=flat-square&logo=vite&logoColor=white)
![PWA](https://img.shields.io/badge/PWA-vite--plugin--pwa-5A0FC8?style=flat-square&logo=pwa&logoColor=white)
<br />
![Package Manager](https://img.shields.io/badge/pnpm-Package%20Manager-F69220?style=flat-square&logo=pnpm&logoColor=white)
![Responsive](https://img.shields.io/badge/Responsive-375px%20%7C%201280px-22C55E?style=flat-square&logo=googlechrome&logoColor=white)

<p>
  <a href="#-descripción-del-proyecto">Descripción</a> •
  <a href="#-requisitos">Requisitos</a> •
  <a href="#-extras-opcionales">Extras</a> •
  <a href="#-stack-tecnológico">Stack</a> •
  <a href="#-estructura-del-proyecto">Estructura</a> •
  <a href="#-instalación-y-ejecución">Instalación</a> •
  <a href="#-git-y-despliegue">Git & Despliegue</a>
</p>

---

</div>

## Descripción del Proyecto

Este proyecto consiste en la maquetación e implementación de una **landing page** para un producto ficticio: **Proteína Vainilla 1 kg** con un precio de **$599 MXN**.

El objetivo es construir una interfaz limpia, accesible, optimizada para SEO básico y completamente responsiva (móvil `375 px` y escritorio `1280 px`), utilizando **HTML5**, **Tailwind CSS v4** y **JavaScript vanilla** sobre un entorno **Vite**.

---

## Requisitos

Lista de verificación de los requerimientos obligatorios de la prueba técnica:

- [ ] **Header:** Logo en texto y menú con 3 enlaces dentro de `<nav>`. En móvil, menú colapsable mediante botón hamburguesa.
- [ ] **Hero:** Título principal (`<h1>`), subtítulo descriptivo, imagen del producto (placeholder o recurso gráfico) y botón CTA `"Comprar ahora"`.
- [ ] **Sección de beneficios:** 3 tarjetas con ícono o emoji, título y texto descriptivo (`1` columna en móvil, `3` columnas en escritorio).
- [ ] **Precio y CTA:** Muestra el precio (`$599 MXN`) y un botón que, al hacer clic, abre un mensaje o modal simple con JavaScript (`"Producto agregado al carrito"`).
- [ ] **Formulario de contacto:** Campos de nombre, correo y mensaje con validación nativa HTML5 (`required`, `type="email"`).
- [ ] **Footer:** Año actual generado dinámicamente con JavaScript y enlaces a redes sociales.
- [ ] **SEO básico:** `<title>`, `<meta name="description">`, `lang="es"`, un único `<h1>` y atributo `alt` en todas las imágenes.
- [ ] **Responsive:** Correcta visualización en `375 px` (celular) y `1280 px` (escritorio).
- [ ] **Git:** Mínimo 3 commits con mensajes descriptivos.

---

## Extras (Opcionales)

Mejoras adicionales contempladas para enriquecer la experiencia de usuario:

- [ ] Animaciones suaves en estado `hover` de botones y tarjetas.
- [ ] Botón flotante de WhatsApp.
- [ ] Soporte de modo oscuro con utilidades `dark:` de Tailwind CSS.
- [ ] Publicación en producción (GitHub Pages, Netlify o Vercel).

---

## Stack Tecnológico

| Tecnología             | Versión / Herramienta       | Propósito                                                |
| :--------------------- | :-------------------------- | :------------------------------------------------------- |
| **HTML5**              | Semántico (`lang="es"`)     | Estructura accesible y SEO básico                        |
| **Tailwind CSS**       | v4 (CDN o integración Vite) | Maquetación utility-first, responsive y modo oscuro      |
| **JavaScript**         | Vanilla (ES6+)              | Menú móvil, modal del carrito, año dinámico y dark mode  |
| **Vite**               | `^7.1.9`                    | Entorno de desarrollo rápido y empaquetado de producción |
| **PWA**                | `vite-plugin-pwa`           | Capacidades progresivas y manifiesto web                 |
| **Gestor de paquetes** | `pnpm`                      | Administración eficiente de dependencias                 |

---

## 📂 Estructura del Proyecto

```text
Landing-prueba/
├── public/
│   ├── images/
│   │   └── proteina-vainilla.png  # Imagen del producto
│   └── favicon.svg
├── src/
│   ├── css/
│   │   └── animations.css         # Animación dígito por dígito del precio
│   ├── js/
│   │   ├── animations.js          # Contadores del Hero y aparición del precio
│   │   ├── benefitsSlider.js      # Carrusel deslizable de beneficios en móvil
│   │   ├── cartModal.js           # Modal "Producto agregado al carrito"
│   │   ├── contactForm.js         # Validación y envío del formulario
│   │   ├── footer.js              # Año dinámico en el footer
│   │   ├── icons.js               # Inicialización selectiva de Lucide
│   │   └── navigation.js          # Menú hamburguesa y modo oscuro
│   ├── main.js                    # Punto de entrada principal
│   ├── pwa.js                     # Registro y manejo de PWA
│   └── style.css                  # Estilos base y configuración Tailwind v4
├── index.html                     # Documento principal de la landing page
├── package.json                   # Scripts y dependencias del proyecto
├── pwa-assets.config.js           # Configuración de assets PWA
├── vite.config.js                 # Configuración de Vite, Tailwind y VitePWA
└── README.md                      # Documentación estandarizada del proyecto
```

---

## 🚀 Instalación y Ejecución

### Prerrequisitos

- **Node.js** `>= 18.x`
- **pnpm** `>= 8.x`

### Pasos

1. **Clonar el repositorio:**

   ```bash
   git clone <URL_DEL_REPOSITORIO>
   cd Landing-prueba
   ```

2. **Instalar dependencias:**

   ```bash
   pnpm install
   ```

3. **Ejecutar en modo desarrollo:**

   ```bash
   pnpm dev
   ```

4. **Compilar para producción:**

   ```bash
   pnpm build
   ```

5. **Previsualizar el build de producción:**
   ```bash
   pnpm preview
   ```

---

## 🔀 Git y Despliegue

### Convención de Commits

El historial mantiene al menos **3 commits descriptivos** siguiendo buenas prácticas (por ejemplo, Conventional Commits):

- `docs: agregar README estandarizado del proyecto`
- `feat: maquetar estructura HTML y estilos con Tailwind CSS`
- `feat: agregar interactividad JS, modo oscuro y botón flotante de WhatsApp`

### Despliegue

El proyecto genera archivos estáticos en la carpeta `dist/` listos para publicarse en:

- **GitHub Pages**
- **Netlify**
- **Vercel**
