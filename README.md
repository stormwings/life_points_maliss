# My MVP Template

Plantilla standalone de React + Vite + Capacitor (Android). Clona este repo para cada nueva mini-app.

## Setup

1. Clona el repositorio:
   ```bash
   git clone https://github.com/your-org/my-mvp-template.git my-new-app
   cd my-new-app
   ```
2. Instala dependencias:
   ```bash
   npm install
   ```

## Development

- **Web hot-reload**  
  ```bash
  npm run dev
  ```  
  Abre [http://localhost:5173](http://localhost:5173).

- **Build production**  
  ```bash
  npm run build
  ```

- **Preview production build**  
  ```bash
  npm run preview
  ```

- **Lint**  
  ```bash
  npm run lint
  ```

## Capacitor (Android)

1. Inicializa Capacitor (una sola vez):
   ```bash
   npm run init:capacitor
   ```
   Que internamente hace:
   ```bash
   npx cap init com.yourdomain.app "AppName" --web-dir=dist
   ```

2. Añade Android:
   ```bash
   npx cap add android
   ```

3. Después de cada build, sincroniza y abre Android Studio:
   ```bash
   npm run sync:android
   npm run open:android
   ```

   - `npm run sync:android` → `npx cap sync android`  
   - `npm run open:android` → `npx cap open android`

4. Dentro de Android Studio, elige tu emulador y presiona ▶ Run.

## Generar APK Release

Para obtener tu APK en modo **release**, tienes dos opciones:

### Opción A: Desde Android Studio

1. Con Android Studio abierto, ve a **Build → Generate Signed Bundle / APK…**
2. Selecciona **APK** y haz clic en **Next**.
3. Configura tu **Keystore** (ruta, alias, contraseñas).
4. Elige la variante **release** y termina el asistente.
5. La APK generada estará en:
   ```
   android/app/build/outputs/apk/release/app-release.apk
   ```

### Opción B: Por línea de comandos con Gradle

Desde la raíz del proyecto, ejecuta:
```bash
cd android
./gradlew assembleRelease   # macOS/Linux
# o en Windows:
# gradlew.bat assembleRelease
```
La APK se generará en:
```
android/app/build/outputs/apk/release/app-release.apk
```

Para instalarla en un dispositivo o emulador:
```bash
adb install -r android/app/build/outputs/apk/release/app-release.apk
```

## Configuración

- **`capacitor.config.json`**  
  - `appId`, `appName`: personaliza.  
  - `webDir`: siempre `dist`.  
  - Para live-reload en Android, añade:
    ```json
    "server": {
      "url": "http://10.0.2.2:5173",
      "cleartext": true
    }
    ```

## Extras

- Para instalar CLI de Capacitor local (ya está en `devDependencies`):
  ```bash
  npm install
  ```
- Si necesitas más plugins nativos (cámara, geolocalización…):
  ```bash
  npm install @capacitor/<plugin-name>
  npm run sync:android
  ```

Con esto tienes todo lo necesario para arrancar tu mini-app Android en segundos. ¡A codificar!
