# My MVP Template

Plantilla standalone de React + Vite + Capacitor (Android). Clona este repo para cada nueva mini-app.

## Requisitos del sistema

Antes de empezar, asegúrate de tener instaladas estas herramientas:

- **Sistemas operativos**  
  Windows 10/11, macOS (versión 12 en adelante) o Linux (distribución reciente).

- **Node.js**  
  - Versión mínima: **24.2.x**  
  - Gestiona paquetes con **npm** (incluido con Node.js).

- **Git**  
  - Para clonar y gestionar el repositorio.

- **Android Studio**  
  - Versión: **Meerkat Feature Drop (2024.3.2 Patch 1)** o posterior.  
  - Incluye el **Android SDK** y el **Android Emulator** por defecto.

- **Java / JDK**  
  - Versión: **20.0.1** (OpenJDK o Oracle JDK).  
  - Configura `JAVA_HOME` apuntando a tu instalación del JDK. (Java a veces lo instala automaticamente)
  - Apache NetBeans IDE 26: Configura algunas cosas globales por defecto (opcional)

- **Emulador Android**  
  - Puedes usar el AVD que trae Android Studio por defecto.  
  - Recomendado: API nivel 33 (Android 13) o superior.

## Setup

1. Clona el repositorio:
   ```bash
   git clone https://github.com/your-org/my-mvp-template.git my-new-app
   cd my-new-app
   ```
2. Instala dependencias y herramientas:
   ```bash
   npm install
   ```

## Scripts disponibles

- **`npm run dev`**  
  Copia la config de dev y arranca Vite con hot-reload:
  ```bash
  npm run dev
  ```

- **`npm run android:dev`**  
  Desarrollo en Android con live-reload:
  ```bash
  npm run android:dev
  ```

- **`npm run android:release`**  
  Build web prod y abre Android Studio:
  ```bash
  npm run android:release
  ```

## Extras

- Añade plugins nativos:
  ```bash
  npm install @capacitor/<plugin-name>
  npm run sync:android
  ```
- Limpieza de caché Android:
  ```bash
  adb uninstall com.tuempresa.app
  npm run android:dev
  ```
