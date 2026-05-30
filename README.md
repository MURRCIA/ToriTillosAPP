# ToriTillos

ToriTillos es una aplicación móvil híbrida de tienda online de zapatillas deportivas y urbanas. Fue desarrollada como trabajo académico por **Jesús Murcia** para la **Universidad Compensar**, en la materia **Desarrollo de aplicaciones móviles híbridas**.

El proyecto busca mostrar una aplicación funcional y clara, con autenticación, consumo de API, catálogo de productos, carrito de compras y almacenamiento local. La app puede ejecutarse como web app en el navegador y también está preparada para Android e iOS mediante Capacitor.

## Tecnologías usadas

- Ionic 8
- Angular 20 con Standalone Components
- Capacitor
- TypeScript
- Tailwind CSS
- Capacitor Preferences para almacenamiento local
- Fake Store API para autenticación

## Cómo se construyó

La aplicación se organizó con una estructura separada por responsabilidades:

```text
src/app/
  core/      servicios, modelos, guards e interceptores
  features/  pantallas principales de la aplicación
  shared/    componentes reutilizables, pipes y utilidades
```

El catálogo se carga desde `src/assets/data/products.json`, con información de productos e imágenes enlazadas por URL. El carrito y la sesión se guardan localmente usando Capacitor Preferences. La autenticación consume una API REST externa y protege las rutas privadas con un guard.

## Funciones principales

- Inicio de sesión con API externa.
- Catálogo de zapatillas con búsqueda y filtros.
- Detalle de producto con galería de imágenes.
- Carrito de compras con cantidades, eliminación y total.
- Persistencia local de sesión y carrito.
- Perfil de usuario con historial simulado.
- Preparación para ejecución en Android, iOS y navegador.

## Credenciales de prueba

```text
Usuario: johnd
Contraseña: m38rmF$
```

## Instalación

Desde la raíz del proyecto:

```bash
npm install
```

## Ejecutar como web app

```bash
npm start
```

Luego abrir:

```text
http://localhost:4200
```

## Ejecutar en Android Studio

Primero se genera la versión web y se sincroniza con Capacitor:

```bash
npm run build:prod
npx cap sync android
npx cap open android
```

Android Studio abrirá el proyecto nativo. Desde allí se puede ejecutar en un emulador o en un dispositivo físico con depuración USB activa.

## Ejecutar en iOS

Para iOS se necesita macOS con Xcode instalado:

```bash
npm run build:prod
npx cap sync ios
npx cap open ios
```

Después de abrir el proyecto en Xcode, se selecciona un simulador o un dispositivo físico y se ejecuta la aplicación.

## Generar build de producción

```bash
npm run build:prod
```

## Comandos útiles

```bash
npm run lint
npm run format
npm run test
```

## Nota académica

Este proyecto evidencia el desarrollo de una aplicación móvil híbrida con soporte para Android e iOS, consumo de servicios API, autenticación, carrito de compras y almacenamiento local, cumpliendo con los objetivos principales de la materia.
