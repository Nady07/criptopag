# Criptoconferencia

Criptoconferencia es un proyecto web desarrollado en **React + TypeScript** con **Tailwind CSS**, pensado para eventos relacionados con criptomonedas. Este README explica cómo instalar, usar y desplegar el proyecto paso a paso.

---

## 🔹 Requisitos

Antes de empezar, asegúrate de tener instalado lo siguiente:

- [Node.js](https://nodejs.org/) v18 o superior
- [npm](https://www.npmjs.com/) (viene con Node.js)
- Un servidor para desplegar los archivos (cPanel, Apache, Nginx, etc.)

---

## 🔹 Instalación

1. **Clonar el repositorio**

```bash
git clone https://github.com/Pericena/criptoconferencia.git
```

2. **Entrar al directorio del proyecto**

```bash
cd criptoconferencia
```

3. **Instalar dependencias**

```bash
npm install
```

> ⚠️ Si no tienes Node.js instalado, descárgalo de [https://nodejs.org/](https://nodejs.org/).

---

## 🔹 Uso en desarrollo

Para correr el proyecto localmente y ver los cambios en tiempo real:

```bash
npm run dev
```

- Esto ejecutará un **servidor de desarrollo** (Vite) en `http://localhost:5173` o el puerto que indique la terminal.
- Abre tu navegador y verifica que la página cargue correctamente.
- Cada cambio en los archivos se reflejará automáticamente gracias a **Hot Module Replacement** (HMR).

---

## 🔹 Construcción para producción

Cuando quieras desplegar el proyecto en un servidor:

1. **Construir el proyecto**

```bash
npm run build
```

- Esto generará una carpeta `dist/` con todos los archivos estáticos listos para producción.

2. **Subir al servidor**

- Sube todo el contenido de la carpeta `dist/` a la raíz de tu hosting o dominio.
- Si usas **cPanel/Apache**, asegúrate de incluir un archivo `.htaccess` para que las rutas SPA funcionen correctamente:

```apache
RewriteEngine On
RewriteBase /

RewriteCond %{REQUEST_FILENAME} !-f
RewriteCond %{REQUEST_FILENAME} !-d
RewriteRule ^ index.html [L]
```

---

## 🔹 Estructura del proyecto

```
criptoconferencia/
│
├─ public/           # Archivos estáticos (logo, favicon, etc.)
├─ src/
│  ├─ components/    # Componentes React (Header, Footer, etc.)
│  ├─ pages/         # Páginas principales (Home, Speakers, Eventos)
│  ├─ App.tsx        # Configuración principal del enrutamiento
│  ├─ index.tsx      # Entrada principal de React
│  └─ styles/        # Tailwind y CSS adicional
├─ package.json
├─ tsconfig.json
└─ README.md
```

---

## 🔹 Uso de componentes

- Cada componente está en `src/components/`.
- Para **agregar o modificar un componente**:
  1. Crear o editar el archivo dentro de `components/`.
  2. Importarlo en la página o layout correspondiente.
  3. Guardar y verificar en desarrollo (`npm run dev`).

---

## 🔹 Navegación SPA

- Se usa **Wouter** para manejar rutas SPA (`/speakers`, `/eventos`, etc.).
- Para que funcione correctamente en producción, **asegúrate de configurar `.htaccess`** como se indica arriba.

---

## 🔹 Scripts disponibles

| Script             | Descripción |
|-------------------|-------------|
| `npm run dev`      | Corre el servidor de desarrollo local |
| `npm run build`    | Construye el proyecto para producción |
| `npm run preview`  | Previsualiza la build de producción |

---

## 🔹 Contribución

Si quieres mejorar el proyecto:

1. Haz un fork del repositorio.
2. Crea una rama con tu feature:  
   ```bash
   git checkout -b feature/nombre-feature
   ```
3. Haz commit de tus cambios y push:  
   ```bash
   git commit -am "Descripción del cambio"
   git push origin feature/nombre-feature
   ```
4. Abre un pull request en el repositorio original.

---

## 🔹 Contacto

- **Desarrollador:**  nadia carvajal - luishiño pericena

---

> 🔹 Nota: Asegúrate de usar `npm run dev` para desarrollo y `npm run build` para producción. No subir directamente la carpeta `src/` al servidor. Solo la carpeta `dist/`.
