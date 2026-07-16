# PosterBanao 🎨 — Festival Greeting & WhatsApp Poster Maker

PosterBanao is an offline-first hybrid mobile application and PWA designed to empower small businesses, shop owners, and individuals to create professional, branded festival greetings, promotional posters, and WhatsApp video invitations in seconds.

Built using **Vanilla JS/CSS/HTML** and wrapped with **Capacitor**, it provides a high-performance, native-like experience while offering clean, client-side data privacy by storing all business details locally.

---

## 📱 APK Download & Installation

You can download and install the pre-built Android app directly from the repository:

👉 **[Download PosterBanao Android APK (v1.0.0)](https://github.com/swastik-01/Poster-Banao/raw/main/apk/PosterBanao.apk)**

---

## ✨ Features

*   **Smart Business Profile & Brand Overlays**: Set up your shop/business details once (logo, business name, phone number, address, website, tagline). The app automatically overlays these details onto any selected poster template using several professional presets:
    *   *Bottom Bar / Top Bar* (standard branding banners)
    *   *Left Stack / Right Stack* (compact sidebar branding)
    *   *Corner Logo* (minimal branding)
    *   *Clean* (no branding)
*   **Custom 2D Canvas Graphics Engine**:
    *   Dynamic rendering of layers (shapes, stickers, text overlays, and images).
    *   Multi-aspect ratio presets: **Square (1:1)**, **Story (9:16)**, **Landscape (16:9)**, and **A4 Portrait**.
    *   Interactive controls: dragging, scaling, rotating, and depth ordering of layers.
    *   Full **Undo/Redo** state manager for seamless design adjustments.
*   **Photo Filters**: Apply custom filters (Vivid, Warm, Cool, Festive, Mono, Fitness, Beauty, Real Estate, and more) directly onto templates.
*   **AI-Powered Slogans & Taglines**: Built-in AI suggestion helper to generate catchy marketing phrases, slogans, and greetings based on categories.
*   **Server-Side Video Render Service**: A Node.js microservice running headless Chrome/Edge and FFmpeg to render dynamic, frame-by-frame `.mp4` video invitations (e.g., animated birthdays, holiday greetings).
*   **Native Share & Gallery Saves**: Direct integration with native Android share sheets and file system to save high-quality designs.

---

## 🛠 Tech Stack

*   **Frontend**: Vanilla HTML5, Vanilla JavaScript, CSS custom properties (Glassmorphism layout, modern typography with Google Fonts `Outfit` and `Poppins`).
*   **Native Wrapper**: **Capacitor 8** (`@capacitor/core`, `@capacitor/android`, `@capacitor/app`, `@capacitor/share`, `@capacitor/filesystem`).
*   **PWA Components**: Service worker (`sw.js`) and PWA Web Manifest (`manifest.json`) for offline capabilities.
*   **Video Render Server**: Node.js, Puppeteer/Headless Browser, FFmpeg with `libx264`.

---

## 📁 Repository Structure

```text
├── android/               # Native Android Studio Gradle Project (Capacitor)
├── apk/                   # Pre-built android app package (.apk)
├── assets/                # Design assets, brand logos, default templates & fonts
├── css/                   # Stylesheets & theme definitions
├── js/                    # Modular JavaScript application code
│   ├── app.js             # Main application orchestrator & router
│   ├── canvas-engine.js   # 2D Canvas rendering & drawing logic
│   ├── profile.js         # Business profile management (localStorage CRUD)
│   ├── templates.js       # Embedded graphic templates, SVGs, and categories
│   ├── ai-text.js         # AI tagline generator suggestions
│   └── native-bridge.js   # Capacitor wrapper hooks
├── server/                # Headless video rendering engine (.mp4 builder)
├── tools/                 # Build utilities & scripts
├── capacitor.config.json  # Capacitor project configuration
├── manifest.json          # PWA configuration
└── sw.js                  # PWA offline cache service worker
```

---

## 🚀 Getting Started

### Prerequisites

*   **Node.js** (v18 or higher recommended)
*   **Android Studio** & **Android SDK** (for building/testing the mobile app)
*   **FFmpeg** (only required if running the video render server)

### 1. Installation

Clone the repository and install the dependencies:

```bash
git clone https://github.com/swastik-01/Poster-Banao.git
cd Poster-Banao
npm install
```

### 2. Local Web Development

Start a lightweight web server locally:

```bash
npm run serve
```
Open **`http://localhost:8765`** in your browser.

### 3. Build & Sync Web Assets

Build the static web bundle inside the `www/` folder:

```bash
npm run build:web
```

To sync your web changes to the Android native folder:

```bash
npm run cap:sync
```

### 4. Build Android App (APK)

Compile the debug APK from the command line:

```bash
npm run android:build
```
This builds and stores the APK at `android/app/build/outputs/apk/debug/app-debug.apk`.

Or, open the project in Android Studio to test on physical devices/emulators:

```bash
npm run android:open
```

### 5. Running the Video Render Service

To start the server-side MP4 generator:

```bash
cd server
npm install
npm run render:server
```
Check health: `curl http://127.0.0.1:8787/health`

---

## 📄 License

This project is open-source and available under the MIT License.
