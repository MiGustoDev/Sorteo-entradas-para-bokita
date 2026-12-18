<div align="center">
  <img src="public/assets/logo-mi-gusto-blanco.png" alt="Mi Gusto" width="160" />

  <h1>Mi Gusto × La Despedida — Landing Sorteo</h1>

  <p>
    Landing page oficial de la campaña promocional <strong>“Despedida de una leyenda”</strong> de Mi Gusto:
    inscripción al sorteo por 4 entradas Platea Media en La Bombonera, previa y traslado.
  </p>

  <p>
    <img src="https://img.shields.io/badge/react-%2320232a.svg?style=for-the-badge&logo=react&logoColor=%2361DAFB" alt="React 19" />
    <img src="https://img.shields.io/badge/vite-%23646CFF.svg?style=for-the-badge&logo=vite&logoColor=white" alt="Vite 6" />
    <img src="https://img.shields.io/badge/Framer-%23000000.svg?style=for-the-badge&logo=framer&logoColor=blue" alt="Framer Motion" />
    <img src="https://img.shields.io/badge/pnpm-%234a4a4a.svg?style=for-the-badge&logo=pnpm&logoColor=f69220" alt="pnpm" />
  </p>
</div>

---

## Galería

<table>
  <tr>
    <td width="50%" align="center">
      <img src="public/Screenshots/Screenshot_1.png" alt="Hero principal de la landing" width="100%" />
      <br />
      <sub><strong>Sección Principal (Hero)</strong></sub>
    </td>
    <td width="50%" align="center">
      <img src="public/Screenshots/Screenshot_2.png" alt="Detalle del premio y pasos" width="100%" />
      <br />
      <sub><strong>Detalle del Sorteo &amp; Requisitos</strong></sub>
    </td>
  </tr>
  <tr>
    <td colspan="2" align="center">
      <img src="public/Screenshots/Screenshot_3.png" alt="Formulario de inscripción" width="72%" />
      <br />
      <sub><strong>Formulario de Participación</strong></sub>
    </td>
  </tr>
</table>

---

## Características principales

- **Diseño editorial responsive (Desktop & Mobile):** Assets dedicados para monitor y celular mediante `<picture>`, manteniendo la identidad visual `#000C26`, `#E0BF80` y `#FFFFFF`.
- **Coreografía de motion sutil:** Barra de progreso ligada al scroll, entrada suave en el Hero, línea conectora animada en la secuencia `1 — 2 — 3 — 4` y transiciones con `framer-motion` (respetando `prefers-reduced-motion`).
- **Formulario con validación estricta:** Control de formato para DNI (7–8 dígitos numéricos), teléfono, email, selector personalizado de 40 sucursales, verificación de mayoría de edad (+18) y aceptación de Bases y Condiciones.
- **Integración con Google Sheets:** Registro de leads y generación de código único de participación (`MG-BOCA-XXXXXX`) mediante proxy PHP (`public/api.php`) y Google Apps Script (`google-sheets/Code.gs`).
- **Bases y Condiciones completas:** Modal accesible con las 16 cláusulas legales y enlace directo desde el formulario y la sección informativa.
- **Vista de sorteo (`/ganador`):** Panel dedicado con ruleta animada para seleccionar ganadores y suplentes de forma transparente.
- **Optimización para redes y WhatsApp:** Meta tags Open Graph y Twitter Cards configurados con `og-preview.jpg` (`800 × 800 px`).

---

## Stack tecnológico

| Capa | Tecnología |
| :--- | :--- |
| **Frontend** | React 19, Vite 6 |
| **Animaciones** | Framer Motion 15 |
| **Estilos** | CSS3 (Custom Properties, Grid, Flexbox, `<picture>`) |
| **Backend / Leads** | PHP (`api.php`) + Google Apps Script (`Code.gs`) |
| **Gestor de paquetes** | pnpm |

---

## Estructura del proyecto

```text
├── google-sheets/
│   └── Code.gs                  # Script de Google Sheets para almacenar registros
├── public/
│   ├── assets/                  # Imágenes de campaña (Desktop, Mobile, íconos y botones)
│   ├── Screenshots/             # Capturas utilizadas en el README
│   ├── api.php                  # Endpoint proxy hacia Google Apps Script
│   ├── favicon.png              # Ícono de pestaña Mi Gusto
│   └── og-preview.jpg           # Imagen Open Graph para WhatsApp y redes
├── src/
│   ├── components/
│   │   ├── BasesModal.jsx       # Modal legal con las 16 cláusulas del sorteo
│   │   └── SorteoForm.jsx       # Formulario validado + selector de sucursales + éxito
│   ├── lib/
│   │   └── sheets.js            # Cliente de comunicación con el backend de leads
│   ├── pages/
│   │   └── GanadorPage.jsx      # Vista /ganador con ruleta de sorteo
│   ├── utils/
│   │   └── confetti.js          # Animación de confetti en Canvas al confirmar inscripción
│   ├── App.jsx                  # Layout principal de la landing
│   ├── index.css                # Sistema visual y reglas responsive
│   └── main.jsx                 # Punto de entrada de React
├── index.html                   # Meta tags Open Graph, título y fuentes
├── package.json
└── vite.config.js               # Configuración de Vite (base: /ladespedida/)
```

---

## Instalación y desarrollo local

### Requisitos previos
- **Node.js** `>= 18`
- **pnpm**

### Pasos

```bash
# 1. Clonar el repositorio
git clone https://github.com/MiGustoDev/Sorteo-entradas-para-bokita.git
cd Sorteo-entradas-para-bokita

# 2. Instalar dependencias
pnpm install

# 3. Configurar variables de entorno (opcional, basado en .env.example)
cp .env.example .env

# 4. Levantar servidor de desarrollo
pnpm run dev
```

Luego abrí `http://localhost:5173/ladespedida/` en tu navegador.

### Scripts disponibles

| Comando | Descripción |
| :--- | :--- |
| `pnpm run dev` | Inicia el servidor local de desarrollo con Vite |
| `pnpm run build` | Genera el build de producción en `dist/` |
| `pnpm run preview` | Previsualiza localmente el build de producción |

---

<div align="center">
  <sub>Desarrollado por el <strong>Departamento de Sistemas de Mi Gusto</strong> · © 2026</sub>
</div>
