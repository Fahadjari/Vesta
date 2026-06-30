<div align="center">

# 🛍️ Vesta — Shop Smarter

A modern, cross‑platform **e‑commerce mobile app** built with **Expo + React Native**.
Browse products, search & filter, save favorites, manage a cart, and check out — with a
polished, theme‑aware UI and a violet → rose brand identity.

</div>

---

## 📱 Screenshots

<table>
  <tr>
    <td align="center"><img src="assets/screenshots/home.png" width="200" alt="Home"/><br/><sub><b>Home / Shop</b></sub></td>
    <td align="center"><img src="assets/screenshots/search.png" width="200" alt="Search"/><br/><sub><b>Search</b></sub></td>
    <td align="center"><img src="assets/screenshots/product.png" width="200" alt="Product details"/><br/><sub><b>Product Details</b></sub></td>
  </tr>
  <tr>
    <td align="center"><img src="assets/screenshots/profile.png" width="200" alt="Profile"/><br/><sub><b>Profile</b></sub></td>
    <td align="center"><img src="assets/screenshots/wishlist.png" width="200" alt="Wishlist"/><br/><sub><b>Wishlist</b></sub></td>
    <td align="center"><img src="assets/images/splash-icon.png" width="200" alt="Splash"/><br/><sub><b>Splash / Brand</b></sub></td>
  </tr>
</table>

> Captured on an iPhone simulator running the app via Expo Go.

---

## ✨ Features

- **Authentication flow** — login / register with a route guard that gates the main app behind sign‑in.
- **Product catalog** — home feed, category browsing, and rich product‑detail pages with image galleries, ratings & reviews.
- **Search & filters** — search screen with a dedicated filter modal.
- **Wishlist** — save / remove favorite products (persisted via local store).
- **Cart & checkout** — add to cart with a live tab‑badge count, address, payment, and order flow.
- **Account** — profile, orders, notifications, help, and privacy screens.
- **Theming** — automatic light / dark mode with a shared design system (NativeWind + Tailwind).
- **Polish** — haptics, skeleton loaders, toasts, and a custom branded splash + icon set.

---

## 🧰 Tech Stack

| Area | Choice |
| --- | --- |
| Framework | [Expo](https://expo.dev) (`~54`) · React Native `0.81` · React `19` |
| Navigation | [Expo Router](https://docs.expo.dev/router/introduction/) (file‑based, tabs + stack) |
| Styling | [NativeWind](https://www.nativewind.dev/) (Tailwind CSS for RN) + light/dark theme |
| State | [Zustand](https://zustand-demo.pmnd.rs/) (auth, cart, wishlist) |
| Data fetching | [TanStack Query](https://tanstack.com/query) + [Axios](https://axios-http.com/) |
| Forms & validation | React Hook Form + [Zod](https://zod.dev/) |
| Secure storage | `expo-secure-store` (auth token) · AsyncStorage |
| Language | TypeScript |

---

## 🚀 Getting Started

### Prerequisites

- **Node.js 18+** (tested on Node 22)
- **npm** (a `package-lock.json` is committed)
- The **Expo Go** app on your phone, or an Android/iOS emulator

### Install & run

```bash
# 1. Install dependencies
npm install

# 2. Start the dev server
npm start
```

Then:

- Scan the QR code with **Expo Go** (Android) or the **Camera** app (iOS), **or**
- Press `a` to open the **Android emulator**, `i` for the **iOS simulator**, or `w` for **web**.

---

## ⚙️ Configuration

App‑wide settings live in [`constants/Config.ts`](constants/Config.ts):

```ts
export const API_URL = 'http://192.168.1.59:5000'; // ← point this at your backend
```

> **Note:** The product data currently comes from **mock data** in
> [`services/products.ts`](services/products.ts) (24 sample products + categories), and auth is
> stubbed in [`store/useAuthStore.ts`](store/useAuthStore.ts). The Axios client in
> [`services/api.ts`](services/api.ts) is fully wired (bearer‑token injection + 401 handling) and
> ready to swap in for a real REST backend. For production, prefer an env var:
>
> ```ts
> export const API_URL = process.env.EXPO_PUBLIC_API_URL ?? 'http://localhost:5000';
> ```

---

## 📦 Building an APK (Android)

This project uses **[EAS Build](https://docs.expo.dev/build/introduction/)** (Expo's cloud build
service). Build profiles are defined in [`eas.json`](eas.json):

| Profile | Output | Use case |
| --- | --- | --- |
| `development` | APK (dev client) | Debugging with native modules |
| `preview` | **APK** | Sideload / share / internal testing |
| `production` | AAB | Google Play Store submission |

### One‑time setup

```bash
# Install the EAS CLI globally
npm install -g eas-cli

# Log in with your Expo account (free to create at expo.dev)
eas login

# Link the project (creates an EAS project id) — run once
eas build:configure
```

### Build the APK

```bash
# Cloud build → returns a download link to the .apk when finished
npm run build:apk
# (equivalent to: eas build --platform android --profile preview)
```

When the build completes, EAS prints a URL — open it to download the `.apk`, then transfer it to
your device and install (enable *Install from unknown sources* if prompted).

### Build locally (no cloud, requires Android SDK + JDK 17)

```bash
npm run build:apk:local
```

### Play Store build (AAB)

```bash
npm run build:android
# (eas build --platform android --profile production)
```

> **Why not just `expo build`?** Classic `expo build` is deprecated. Expo Go is for development
> only; a standalone installable APK must be produced via EAS Build (cloud or `--local`) or by
> running `npx expo prebuild` and building with Gradle directly.

---

## 🎨 Branding & Assets

Brand identity: **violet `#7c3aed` → fuchsia `#c026d3` → rose `#fb7185`**, with a shopping‑bag
mark containing a stylized **“V”** and a spark accent.

Source vectors and a render script live in [`assets/brand/`](assets/brand/):

| Source SVG | Generated PNG | Purpose |
| --- | --- | --- |
| `icon.svg` | `assets/images/icon.png` | App icon (iOS / store) |
| `adaptive.svg` | `assets/images/adaptive-icon.png` | Android adaptive icon foreground |
| `favicon.svg` | `assets/images/favicon.png` | Web favicon |
| `splash.svg` | `assets/images/splash-icon.png` | Splash screen logo + wordmark |

To tweak the logo, edit the SVGs and regenerate the PNGs:

```bash
npm run assets   # renders all brand SVGs → assets/images/*.png (uses sharp)
```

---

## 🗂️ Project Structure

```
Ecommerce/
├── app/                    # Expo Router routes (file-based navigation)
│   ├── (tabs)/             # Bottom-tab screens: Shop, Search, Saved, Cart, Me
│   ├── product/[id].tsx    # Product detail
│   ├── category/[name].tsx # Category listing
│   ├── login.tsx · register.tsx · checkout.tsx · payment.tsx · orders.tsx …
│   └── _layout.tsx         # Root layout + auth route guard
├── features/               # Screen implementations grouped by domain
│   ├── auth/ home/ products/ cart/ checkout/ wishlist/ search/ …
├── components/             # Reusable UI (Button, Input, ProductCard, Skeleton, providers)
├── store/                  # Zustand stores (auth, cart, wishlist)
├── services/               # API client + data layer (api.ts, products.ts, QueryProvider)
├── constants/              # Config + Colors (theme)
├── hooks/ · utils/ · types/
├── assets/
│   ├── brand/              # Logo source SVGs + render.js
│   ├── images/             # Generated icons & splash
│   └── fonts/
├── app.json                # Expo config (name, icons, splash, identifiers)
├── eas.json                # EAS Build profiles
└── tailwind.config.js      # Design tokens (primary / accent palettes)
```

---

## 📜 Available Scripts

| Script | Description |
| --- | --- |
| `npm start` | Start the Expo dev server |
| `npm run android` | Open on Android emulator/device |
| `npm run ios` | Open on iOS simulator |
| `npm run web` | Run in the browser |
| `npm run assets` | Regenerate brand PNGs from the source SVGs |
| `npm run build:apk` | EAS cloud build → installable Android **APK** |
| `npm run build:apk:local` | Build the APK locally (Android SDK required) |
| `npm run build:android` | EAS production build → **AAB** for Play Store |

---

## 🗺️ Roadmap / Next Steps

- [ ] Connect product, cart, and order flows to a live REST backend (Axios client is ready).
- [ ] Replace stubbed auth with real token verification / refresh.
- [ ] Move `API_URL` to an `EXPO_PUBLIC_API_URL` environment variable.
- [ ] Add automated tests (a `react-test-renderer` dev dependency is already present).

---

<div align="center">
Built with ❤️ using Expo & React Native.
</div>
