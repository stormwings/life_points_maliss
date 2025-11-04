# Life Points — Maliss (React + Vite + Capacitor)

A minimal, production-ready **Life Points calculator** optimized for the **Maliss** deck.
Built with **React 19**, **Vite 6**, **TailwindCSS 3**, and **Capacitor 7** to ship **Android / iOS / Web** from a single codebase.

This repo is intentionally clean and componentized so you can **clone and retheme** it into other calculators or lightweight mobile/web apps.

---

## Features

* Instant UI with Vite + React 19
* Capacitor 7 targets Android (iOS ready to add), plus web
* Tailwind utility styling; dark, compact, mobile-first

---

## Tech Stack

* **Frontend:** React 19, Vite 6, TailwindCSS 3
* **Bridge:** Capacitor 7 (`@capacitor/core`, `@capacitor/android`)
* **Tooling:** ESLint 9, npm-run-all, cross-env, shx

---

## Getting Started

### Prerequisites

* **Node.js 20+** and **npm 9+**
* For Android: **Android Studio** + SDK, device/emulator with USB debugging
* (Optional) Java 17 if Gradle requires it

### Install

```bash
git clone <your-fork-url> life_points_maliss
cd life_points_maliss
npm i
```

---

### Web (Dev)

```bash
npm run dev
# visit the host shown by Vite (e.g., http://localhost:5173)
```

### Web (Build)

```bash
npm run build
# output in dist/
```

### Android (Dev)

```bash
npm run android:dev
# This runs Vite dev server and opens the Android project in Android Studio.
# In Android Studio, Run ▶ to install on device/emulator; it will connect to the dev server.
```

### Android (Release flow)

```bash
npm run android:release
# Builds web assets (prod), syncs them to the native project and opens Android Studio.
# Generate signed APK/AAB from Android Studio as usual.
```

> **iOS**: not included in `package.json` yet, but you can add `@capacitor/ios`, run `npx cap add ios`, then replicate the Android scripts for iOS.
