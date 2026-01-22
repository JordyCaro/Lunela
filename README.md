# Lunela Style - Estilo que Empodera

Aplicación web moderna para la tienda de moda **Lunela Style**, especializada en blusas, bodys y corsets exclusivos para dama y caballero. Prendas únicas hechas sobre pedido con los mejores materiales.

## 🎨 Sobre el Proyecto

Lunela Style es una plataforma de e-commerce que presenta una colección exclusiva de prendas de vestir diseñadas para realzar un estilo único. La aplicación incluye:

- **Catálogo de productos** con filtros por categoría
- **Sección de información** sobre la marca y productos
- **Formulario de contacto** para consultas y pedidos
- **Diseño responsive** optimizado para todos los dispositivos

## 🚀 Tecnologías Utilizadas

Este proyecto está construido con:

- **Vite** - Build tool y dev server
- **TypeScript** - Tipado estático
- **React** - Biblioteca de UI
- **React Router** - Enrutamiento
- **shadcn-ui** - Componentes UI modernos
- **Tailwind CSS** - Framework de estilos
- **Framer Motion** - Animaciones fluidas
- **React Helmet Async** - Gestión de meta tags

## 📋 Requisitos Previos

- Node.js (versión 18 o superior)
- npm o yarn

## 🔧 Instalación

1. Clona el repositorio:
```bash
git clone git@github.com:JordyCaro/lunela-style.git
cd lunela-style
```

2. Instala las dependencias:
```bash
npm install
```

3. Inicia el servidor de desarrollo:
```bash
npm run dev
```

4. Abre tu navegador en `http://localhost:8080`

## 📜 Scripts Disponibles

- `npm run dev` - Inicia el servidor de desarrollo
- `npm run build` - Construye la aplicación para producción
- `npm run build:dev` - Construye en modo desarrollo
- `npm run preview` - Previsualiza la build de producción
- `npm run lint` - Ejecuta el linter

## 📁 Estructura del Proyecto

```
lunela-style/
├── public/          # Archivos estáticos
├── src/
│   ├── assets/     # Imágenes y recursos
│   ├── components/ # Componentes React
│   │   └── ui/     # Componentes UI de shadcn
│   ├── hooks/      # Custom hooks
│   ├── lib/        # Utilidades
│   ├── pages/      # Páginas de la aplicación
│   └── main.tsx    # Punto de entrada
├── index.html
└── package.json
```

## 🎯 Características Principales

- ✨ Interfaz moderna y elegante
- 📱 Diseño completamente responsive
- 🎨 Animaciones suaves con Framer Motion
- 🔍 Catálogo con filtros por categoría
- 📧 Formulario de contacto funcional
- ♿ Accesibilidad (ARIA labels)
- 🚀 Optimizado para rendimiento

## 📝 Configuración de Git

Este proyecto utiliza configuración **LOCAL** de Git que solo afecta a este repositorio:

- **Usuario:** JordyCaro
- **Email:** jhordan_caro@hotmail.com
- **Remote:** git@github.com:JordyCaro/lunela-style.git

Ver más detalles en [CONFIGURACION-GIT.md](./CONFIGURACION-GIT.md)

## 🚢 Despliegue

Para desplegar la aplicación:

1. Construye la aplicación:
```bash
npm run build
```

2. Los archivos estáticos estarán en la carpeta `dist/`

3. Puedes desplegar en cualquier servicio de hosting estático como:
   - Vercel
   - Netlify
   - GitHub Pages
   - AWS S3 + CloudFront

## 👤 Autor

**Leonela Caro** - Diseñadora y creadora de Lunela Style

## 📄 Licencia

Este proyecto es privado y propiedad de Lunela Style.
