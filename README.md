# Mis Tareas — To-do List App (TodoApp 1210460)

Aplicación híbrida para gestionar tareas pendientes, hecha con Ionic Framework
(React), Vite y Capacitor.

## Funcionalidades

- **Inicio:** resumen de tareas pendientes y completadas, avance general,
  pendientes por tipo y próximas tareas.
- **Agregar tarea:** nombre (obligatorio), descripción y tipo
  (trabajo, casa o negocios).
- **Lista de tareas:** filtro de pendientes, hechas o todas; marcar como
  completada tocando el círculo; eliminar deslizando a la izquierda, con
  opción de deshacer.
- **Detalle de tarea:** nombre, descripción, tipo, estado de completado y
  fechas; marcar como completada o pendiente y eliminar.

Las tareas se guardan en el almacenamiento local del dispositivo, así que se
conservan al cerrar la app. No requiere internet ni cuentas de usuario.

## Requisitos

- Node.js 22 o superior
- Android Studio (solo para generar el APK)

## Ejecutar en el navegador

```bash
npm install
npm run dev
```

Abrir la dirección que muestra la terminal (normalmente http://localhost:5173).
Para verla como teléfono: F12 y luego Ctrl + Shift + M.

## Generar el APK

```bash
npm run build
npx cap add android      # solo la primera vez
npx cap sync android
npx cap open android
```

En Android Studio: **Build > Generate App Bundles or APKs > Generate APKs**.
El archivo queda en `android/app/build/outputs/apk/debug/app-debug.apk`.

## Estructura

| Archivo | Contenido |
|---|---|
| `src/App.tsx` | Estado de las tareas, navegación y acciones |
| `src/pages/Inicio.tsx` | Resumen de tareas |
| `src/pages/AgregarTarea.tsx` | Formulario para agregar |
| `src/pages/ListaTareas.tsx` | Lista con filtro, completar y eliminar |
| `src/pages/DetalleTarea.tsx` | Detalle de una tarea |
| `src/datos/tareas.ts` | Modelo de datos y almacenamiento local |
| `src/componentes/` | Barra inferior y etiqueta de tipo |
| `src/theme/` | Colores y estilos |

**Autor:** Luis Estuardo Lima — 1210460
