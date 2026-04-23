# 🏗️ Guía de Personalización — Template Constructora

Convierte este template en el sitio real de tu constructora en menos de una hora.

---

## ✅ Requisitos
- [Node.js 18+](https://nodejs.org) · [VS Code](https://code.visualstudio.com)
```bash
npm install && npm run dev
# http://localhost:5173
```

---

## 📝 Paso 1 — Datos de la empresa
`src/data/content.js` → sección `business`:
```js
name:     "Constructora Hernández",
founded:  "1998",
license:  "Lic. de Obra No. 123456",
phone:    "+52 55 1234 5678",
whatsapp: "5215512345678",
email:    "contacto@constructora.com",
```

---

## 🏗️ Paso 2 — Proyectos
`content.js` → `projects`. Campos clave:
| Campo | Descripción |
|---|---|
| `title` | Nombre del proyecto |
| `category` | Residencial / Comercial / Industrial / Institucional |
| `categoryColor` | Color del badge (hex) |
| `area` | Superficie en m² |
| `featured` | `true` = aparece en la Home (máx 3) |

---

## 🔧 Paso 3 — Servicios
`content.js` → `services`. Cada servicio tiene `title`, `description` e `items` (lista de subtítulos).

---

## 👥 Paso 4 — Equipo directivo
`content.js` → `about.team`. Cambia nombre, rol, foto (URL de Cloudinary) y años de experiencia.

---

## 🏅 Paso 5 — Certificaciones
`content.js` → `about.certifications`. Array de strings. Agrega o quita certificaciones según las que tenga tu empresa.

---

## 🎨 Paso 6 — Colores
`src/styles/theme.js`:
```js
primary: "#f5a623",  // Amarillo acero → tu color de acento
bg:      "#e8e4df",  // Concreto → fondo base
iron:    "#1a1a1a",  // Negro → fondos oscuros
```
También actualiza `:root` en `src/index.css`.

---

## 🖼️ Paso 7 — Logo
En `src/components/ui/PlaceholderLogo.jsx` reemplaza el SVG por:
```jsx
<img src="/logo.svg" alt="Logo" style={{ height: s.i }} />
```
Coloca tu logo en `public/logo.svg`.

---

## 🚀 Paso 8 — Deploy
```bash
npm run build
```
Sube a [vercel.com](https://vercel.com) conectando tu repo de GitHub.

---

## 🆘 Soporte
**AlphaDev Studios** · [alphadevstudios.com](https://alphadevstudios.com)
