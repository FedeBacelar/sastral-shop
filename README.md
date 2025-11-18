# Sastral Shop

**Sastral Shop** es la aplicación web utilizada por los clientes finales para navegar la tienda online y realizar compras. Es la tienda web del ecosistema **Sastral Commerce** utilizada por comercios, diseñada para ofrecer una experiencia de compra moderna, clara y eficiente.

## 📋 Descripción

Sastral Shop forma parte del ecosistema **Sastral Commerce**, una plataforma creada para que cualquier comercio pueda vender sus productos de manera online sin complejidad técnica. Esta aplicación representa la experiencia completa de compra: explorar productos, ver detalles, agregar al carrito y finalizar pedidos.

Sastral Shop es uno de los tres productos principales del ecosistema:
* **sastral-shop**: Tienda web para clientes finales
* **sastral-backoffice**: Aplicación administrativa
* **sastral-engine**: API backend

### Objetivos principales

* Brindar un canal de ventas disponible 24/7 para comercios
* Ofrecer una experiencia de usuario clara y moderna
* Facilitar la navegación y búsqueda de productos
* Gestionar el proceso completo de compra desde el catálogo hasta el checkout

## 🚀 Tecnologías

* **Angular** 20.3.0 - Framework principal
* **TypeScript** 5.9.2 - Lenguaje de programación
* **RxJS** 7.8.0 - Programación reactiva
* **SCSS** - Estilos con variables y mixins
* **Angular Router** - Navegación y lazy loading
* **Angular Signals** - Reactividad moderna

## ✨ Características principales

### 🏠 Home (Página principal)
Punto de entrada del usuario con contenido destacado, banners, colecciones y accesos rápidos a categorías.

### 🛍️ Catalog (Catálogo)
Exploración completa de productos con:
* Listado general de productos
* Búsqueda y filtros
* Filtrado por categorías
* Acceso directo al detalle del producto

### 📦 Product Detail (Detalle del producto)
Página dedicada a cada producto con:
* Galería de imágenes
* Descripción completa
* Variantes (talles, colores, etc.)
* Precio y disponibilidad
* Botón para agregar al carrito

### 🛒 Cart (Carrito de compras)
Gestión de productos seleccionados:
* Listado de ítems
* Modificación de cantidades
* Eliminación de productos
* Cálculo de subtotales y total

### ⭐ Favorites (Lista de favoritos)
Funcionalidad para guardar productos preferidos:
* Guardar o quitar productos como favoritos
* Consultar la lista en cualquier momento
* Acceso rápido al detalle de cada producto

### 👤 Session (Gestión de usuario)
Administración de datos del usuario registrado:
* Información personal
* Direcciones guardadas
* Historial de compras
* Configuraciones de perfil

### 🔐 Auth (Autenticación)
Sistema de autenticación con:
* Registro con email y contraseña
* Login tradicional
* Login con Google (opcional)
* Recuperación de contraseña

## 📁 Estructura del proyecto

```
src/app/
├── core/                    # Servicios globales, guards, modelos base
│   ├── factories/          # Factories (app-initializer)
│   ├── guards/             # Guards de rutas
│   ├── interceptors/       # Interceptores HTTP
│   ├── models/             # Modelos e interfaces globales
│   ├── services/           # Servicios globales (app-config, product, etc.)
│   └── utils/              # Utilidades globales
│
├── features/               # Funcionalidades agrupadas por dominio
│   ├── auth/              # Autenticación
│   ├── cart/              # Carrito de compras
│   ├── catalog/           # Catálogo de productos
│   ├── favorites/         # Lista de favoritos
│   ├── home/              # Página principal
│   ├── product/           # Detalle del producto
│   └── session/           # Gestión de usuario
│
├── layouts/               # Estructura general de la app
│   ├── auth-layout/       # Layout para páginas de autenticación
│   └── main-layout/       # Layout principal con header, footer, navbar
│
├── shared/                # Componentes, pipes y directivas reutilizables
│   ├── components/        # Componentes compartidos (product-card, carousel, etc.)
│   ├── directives/        # Directivas reutilizables
│   └── pipes/             # Pipes de formato (precio, fecha, etc.)
│
├── app.routes.ts          # Configuración de rutas principales
└── app.ts                 # Componente raíz
```

## 📋 Requisitos previos

* **Node.js** >= 18.x
* **npm** >= 9.x (o **yarn** / **pnpm**)
* **Angular CLI** 20.3.5

## 🔧 Instalación

1. Instalar dependencias:
```bash
npm install
```

2. Configurar variables de entorno:
   * Editar `src/environments/environment.ts` para desarrollo
   * Editar `src/environments/environment.production.ts` para producción

## ⚙️ Configuración

### Variables de entorno

El proyecto utiliza archivos de entorno para configurar la aplicación:

**`src/environments/environment.ts`** (desarrollo):
```typescript
export const environment = {
  production: false,
  apiUrl: 'http://localhost:3000/api',
  defaultLogoUrl: 'assets/images/logo/sastral-commerce.png',
  defaultCurrency: {
    code: 'ARS',
    symbol: '$',
    locale: 'es-AR'
  },
  configTimeout: 5000
};
```

**`src/environments/environment.production.ts`** (producción):
Configurar con los valores correspondientes al entorno de producción.

### Configuración de la API

La aplicación se conecta a una API backend. Asegúrate de que:
* La URL de la API esté correctamente configurada en los archivos de entorno
* El backend esté corriendo y accesible
* Los endpoints esperados estén disponibles



## 🏗️ Arquitectura

### Componentes Standalone
La aplicación utiliza **componentes standalone** de Angular, eliminando la necesidad de `NgModules`. Cada componente, directiva y pipe es independiente.

### Lazy Loading
Todas las features se cargan de forma perezosa (`lazy loading`) para optimizar el rendimiento inicial de la aplicación.

### Routing
El sistema de rutas está configurado en `app.routes.ts` con:
* Rutas principales con lazy loading
* Layouts separados (auth-layout y main-layout)
* Manejo de rutas no encontradas (`not-found`)
* Redirecciones automáticas

### Gestión de estado
* **Signals** de Angular para estado reactivo
* **RxJS Observables** para flujos asíncronos
* Servicios encapsulados con métodos de lectura y mutación controlada

### Estilos
* **SCSS** con variables globales en `src/styles/_tokens.scss`
* Diseño responsive con breakpoints definidos
* Estilos encapsulados por componente
* Reset CSS en `src/styles/_reset.scss`

## 🎨 Estilos y diseño

### Variables globales
Las variables de diseño (colores, espaciados, tipografía, breakpoints) se encuentran en:
* `src/styles/_tokens.scss`

### Responsive
La aplicación está diseñada para ser responsive, utilizando:
* Unidades `rem` para escalado relativo
* Breakpoints definidos en `_tokens.scss`
* Media queries en componentes individuales

## 📦 Build y Deployment

### Build de producción
```bash
ng build --configuration production
```

### Optimizaciones
El build de producción incluye:
* Minificación de código
* Tree-shaking
* Optimización de bundles
* AOT (Ahead-of-Time) compilation

### Output
Los archivos compilados se generan en `dist/sastral-shop/browser/` y están listos para ser desplegados en cualquier servidor web estático o CDN.



## Convenciones de código
* Usar `kebab-case` para nombres de archivos
* Usar `camelCase` para variables y métodos
* Componentes standalone con `standalone: true`
* Tipado fuerte, evitar `any`
* Interfaces con prefijo `I` (ej: `IProduct`)
* Prefijos `app` para directivas y pipes personalizados


