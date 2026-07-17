# VICO ARQ GROUP - Landing Page & Web Application

[![Design System: Industrial Precision](https://img.shields.io/badge/Design%20System-Industrial%20Precision-a83300.svg)](DESIGN.md)
[![Status: Production Ready](https://img.shields.io/badge/Status-Production%20Ready-25D366.svg)](#)
[![License: All Rights Reserved](https://img.shields.io/badge/License-Proprietary-00668a.svg)](#)

Landing page profesional y aplicación web para **VICO ARQ GROUP**, estudio de arquitectura de interiores, desarrollo inmobiliario y construcción de alta precisión ubicado en Santa Úrsula Coapa, Ciudad de México.

---

## 🏗️ Descripción del Proyecto

El sitio web oficial de **VICO ARQ GROUP** está diseñado con el sistema visual **Industrial Precision**, combinando la estética minimalista y rigurosidad estructural de los planos arquitectónicos con detalles corporativos modernos. 

### ✨ Características Principales
- **⚡ 100% Responsive & Mobile-First:** Navegación optimizada con menú hamburguesa animado tipo drawer y soporte completo para dispositivos móviles.
- **🎨 Design System "Industrial Precision":** Tipografía en Montserrat (títulos monumentales) + Inter (cuerpo técnico), cuadrícula estructural al 8px baseline, bordes sólidos de 1px y paleta de colores curada (Warm Orange `#a83300`, Cyan Blue `#00668a` y Charcoal Gray).
- **🟢 Integración de WhatsApp Directa:** Botones interactivos (CTA principal, FAB con animación `pulse-green` y tarjetas de cotización) enlazados directamente al WhatsApp del negocio con mensajes predefinidos.
- **🗺️ Mapa Interactivo de Google Maps:** Ubicación real en Santa Úrsula Coapa integrada mediante `iframe` embebido, con transición en escala de grises al hacer hover y botón directo de apertura.
- **💫 Micro-animaciones & Scroll Reveal:** Animaciones fluidas al hacer scroll utilizando `IntersectionObserver`, transiciones de escala de grises en el portafolio y acordeón interactivo (`<details>`/`<summary>`) en la sección de preguntas frecuentes (FAQ).
- **🔍 SEO y Accesibilidad (A11Y):** Meta tags completas, OpenGraph y datos estructurados en formato **Schema.org JSON-LD** para `GeneralContractor` y `LocalBusiness`. Todos los elementos interactivos cuentan con atributos `aria-label` y estilos de `focus-visible` de alto contraste.

---

## 🛠️ Tecnologías Usadas

* **HTML5 Semántico:** Estructuración clara de secciones (`<nav>`, `<header>`, `<main>`, `<section>`, `<aside>`, `<footer>`, `<details>`).
* **Tailwind CSS (v3 vía CDN):** Configuración personalizada extendida con todos los tokens de color, tipografías y reglas de espaciado exactas del Design System.
* **Vanilla JavaScript (`main.js`):** Lógica modular sin dependencias para el menú móvil, IntersectionObserver de scroll reveal, gestión de estados de navbar y comportamiento del acordeón.
* **Google Fonts:** `Montserrat` (600, 700) e `Inter` (400, 500, 600).
* **Material Symbols Outlined:** Íconos técnicos y de blueprint vectoriales de Google.

---

## 📁 Estructura del Proyecto

```text
vicoarq/
├── index.html              # Página principal (100% funcional y optimizada en la raíz)
├── assets/
│   ├── css/
│   │   └── styles.css      # Estilos personalizados (Glassmorphism, CAD borders, animations)
│   └── js/
│       └── main.js         # Lógica de navegación, menú drawer, reveals y acordeón
├── README.md               # Documentación general del proyecto
├── DESIGN.md               # Especificaciones del Design System "Industrial Precision"
└── .gitignore              # Archivos ignorados por Git
```

---

## 🚀 Cómo Desplegar

### 1. GitHub Pages (Recomendado)
El proyecto está configurado para desplegarse instantáneamente con **GitHub Pages** al mantener `index.html` en la raíz del repositorio:
1. Sube los archivos a tu repositorio de GitHub en la rama `main`.
2. Ve a **Settings** > **Pages** en tu repositorio de GitHub.
3. En **Source**, selecciona `Deploy from a branch`.
4. Elige la rama `main` y la carpeta raíz (`/ (root)`).
5. ¡Listo! Tu sitio estará en vivo en pocos segundos en `https://<tu-usuario>.github.io/vicoarq/`.

### 2. Netlify o Vercel
1. Conecta tu repositorio de GitHub en Netlify o Vercel.
2. Deja el comando de compilación (Build Command) en blanco o por defecto.
3. El directorio de salida (Output/Publish Directory) debe ser la raíz (`.`).
4. Haz clic en **Deploy**.

---

## 🏢 Datos Reales del Negocio (Contacto)

* **Nombre Oficial:** VICO ARQ GROUP
* **Dirección:** Calle Juárez #49, Santa Úrsula Coapa, Ciudad de México, 04650
* **Ubicación Geográfica:** Coyoacán / Tlalpan, CDMX - México
* **Teléfono Directo:** [+52 55 6812 5741](tel:+525568125741)
* **WhatsApp Oficial:** [+52 55 6812 5741](https://wa.me/525568125741?text=Hola,%20vi%20su%20página%20web%20y%20me%20gustaría%20cotizar%20un%20proyecto)
* **Correo Electrónico:** [grupovicoarq@outlook.com](mailto:grupovicoarq@outlook.com)
* **Redes Sociales:**
  * **Facebook:** [VICO ARQ Mexico](https://www.facebook.com/vicoarqmexico/)
  * **Construex:** [Perfil Exclusivo Construex](https://www.construex.com.mx/exhibidores/vico_arq_group)
* **Miembro desde:** 10 de abril del 2023

---

## 🎨 Créditos de Diseño

Desarrollado y estructurado siguiendo el sistema de diseño **Industrial Precision Design System**, conceptualizado para transmitir precisión técnica, rigurosidad arquitectónica y confianza corporativa.

© 2026 **VICO ARQ GROUP**. Todos los derechos reservados.
