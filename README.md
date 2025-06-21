# My MVP Template

A standalone React + Vite + Capacitor starter. Clone this repo for each new mini-app.

## Setup

1. Clone this repository:
   ```bash
   git clone https://github.com/your-org/my-mvp-template.git my-new-app
   cd my-new-app
````

2. Install dependencies:

   ```bash
   npm install
   ```

## Development

* **Web hot‑reload**:

  ```bash
  npm run dev
  ```

  Open [http://localhost:5173](http://localhost:5173).

* **Build production**:

  ```bash
  npm run build
  ```

* **Preview production build**:

  ```bash
  npm run preview
  ```

* **Lint code**:

  ```bash
  npm run lint
  ```

## Capacitor Native

1. Initialize Capacitor (only once):

   ```bash
   npx cap init com.yourdomain.app "AppName"
   ```
2. Add Android or iOS when ready:

   ```bash
   npx cap add android
   npx cap add ios      # macOS + Xcode required
   ```
3. Sync web assets after each `npm run build`:

   ```bash
   npx cap copy
   ```
4. Open native IDE:

   ```bash
   npx cap open android
   npx cap open ios
   ```

## Configuration

* **`capacitor.config.json`**:

  * `appId`, `appName`: set your own.
  * `webDir`: stays as `dist`.
  * **Local dev**: to enable live‑reload, add:

    ```json
    "server": { "url": "http://10.0.2.2:5173", "cleartext": true }
    ```

## Further Customization

* Add any Vite or ESLint plugins by installing and updating `vite.config.js` or `.eslintrc`.
* Include testing libraries or CI configs as needed.

```

With this setup, you can `git clone` the template for each new project, update names in `package.json` and `capacitor.config.json`, and start coding immediately.

```
