<div align="center">

# 🏙️ CivicPulse
### Mumbai Hyperlocal Civic Intelligence Command Center

*An open-source, spatial mapping dashboard for reporting, tracking, and resolving potholes, waterlogging, streetlight outages, and drainage issues across Mumbai wards.*
App is Live:- https://civic-pulse-gamma-six.vercel.app/

[![SWoC '27](https://img.shields.io/badge/Program-SWoC_'27-06b6d4?style=for-the-badge&logo=github&logoColor=white)](https://github.com/CoderSoham345/CivicPulse)
[![License: MIT](https://img.shields.io/badge/License-MIT-10b981?style=for-the-badge)](LICENSE)
[![TypeScript](https://img.shields.io/badge/TypeScript-99.3%25-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](#tech-stack)
[![React](https://img.shields.io/badge/React-Vite-61DAFB?style=for-the-badge&logo=react&logoColor=black)](#tech-stack)
[![Leaflet](https://img.shields.io/badge/Maps-Leaflet-199900?style=for-the-badge&logo=leaflet&logoColor=white)](#architecture--features)

[![GitHub Stars](https://img.shields.io/github/stars/CoderSoham345/CivicPulse?style=flat-square&color=f59e0b)](https://github.com/CoderSoham345/CivicPulse/stargazers)
[![GitHub Issues](https://img.shields.io/github/issues/CoderSoham345/CivicPulse?style=flat-square&color=ef4444)](https://github.com/CoderSoham345/CivicPulse/issues)
[![GitHub PRs](https://img.shields.io/github/issues-pr/CoderSoham345/CivicPulse?style=flat-square&color=8b5cf6)](https://github.com/CoderSoham345/CivicPulse/pulls)

</div>

---

## ✨ Architecture & Features

| Feature | What It Does |
| :--- | :--- |
| 🗺️ **Dual-Engine Spatial Map** | Powered by Leaflet with **MapTiler dark vector tiles** (`streets-v2-dark`), **Hybrid Satellite** view, and automatic fallback to free **CARTO dark tiles** — zero setup required. |
| 📍 **Haversine Proximity Detector** | Real-time **150-meter duplicate warning** when reporting new incidents to keep the ward map clean and accurate. |
| 📊 **Executive KPI Metric Row** | Dynamically computed total reports, active critical alerts, median resolution time (`24.8 hrs`), and highest-severity ward tracker. |
| 🧭 **Full Command Center Navigation** | Switch seamlessly across *Spatial Live Map*, *Ward Analytics*, *Live Incident Feed*, *Ward Leaderboards*, *Dispatch & Resolutions*, and *Audit & PR Review*. |
| ⚡ **Interactive Inspector & Pipeline** | Live upvote severity counter with `localStorage` persistence, local discussion threads, and a 5-stage resolution pipeline: **`Reported` → `Verified` → `Dispatched` → `In Progress` → `Resolved`**. |

---

## 🛠️ Tech Stack

<div align="center">

![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)
![Leaflet](https://img.shields.io/badge/Leaflet-199900?style=for-the-badge&logo=leaflet&logoColor=white)

</div>

---

## 🚀 Local Setup & Quickstart

No API keys or `.env` files are required to run locally — CivicPulse automatically falls back to free CARTO dark tiles out of the box.

```bash
# 1. Clone the repository
git clone [https://github.com/CoderSoham345/CivicPulse.git](https://github.com/CoderSoham345/CivicPulse.git)
cd CivicPulse

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

---

## 📱 Progressive Web App (PWA) & Offline Support

CivicPulse can be installed on desktop and mobile devices and continues to work with locally stored incident data when offline.

### Installing CivicPulse

- **Chrome / Edge (Desktop):** Open the deployed app (or production preview), click the **Install CivicPulse** icon in the address bar (or menu → *Save and share* / *Apps* → *Install this site as an app*).
- **Android (Chrome):** Open the menu (`⋮`) and tap **Install app** or **Add to Home screen**.
- **iOS (Safari):** Tap **Share** → **Add to Home Screen**.

### Offline Functionality

- All civic issue reports, upvotes, resolution statuses, and discussion comments are persisted in `localStorage` (`civicpulse_mumbai_command_center_v3`).
- After the first visit to a production build, the app shell (HTML, JavaScript, bundled Leaflet CSS, icons, and manifest) is served from the service worker cache so refreshing the page offline—including deep-linked URLs like `/?issue=issue-1`—loads without a blank screen.
- Creating new reports, upvoting, updating statuses, adding comments, filtering, and switching between views continue to work offline against local storage.
- The **TopBar** displays real-time browser connectivity status (`ONLINE • 24 WARDS` vs. `OFFLINE MODE • LOCAL DATA`).

### Service Worker & Caching Overview

- Implemented in [`public/sw.js`](public/sw.js) and registered in production builds only via [`src/utils/registerServiceWorker.ts`](src/utils/registerServiceWorker.ts).
- At build time, the `inject-sw-precache` Vite plugin in [`vite.config.ts`](vite.config.ts) injects the exact hashed `dist/` asset list and a SHA-256 cache version hash into `dist/sw.js`.
- **Navigation requests:** Network-first with cached `/index.html` fallback.
- **Same-origin static assets:** Cache-first with runtime cache fill.
- **Cross-origin requests:** Intentionally bypassed—third-party resources such as MapTiler/CARTO map tiles and Unsplash photos are not aggressively cached.

### Known Limitations

- **Live map tiles:** MapTiler and CARTO basemap tiles require an active internet connection. When offline (or if external tile providers are unreachable), the map displays a non-blocking offline notice while keeping incident pins, heatmap density, popups, tooltips, and location picking usable.
- **Remote evidence photos:** External image URLs (such as Unsplash presets) may fail to load offline; the inspector falls back cleanly to its built-in placeholder card.
- **Local-only persistence:** Offline changes are stored locally in the browser and are not automatically synchronized to a remote server.

### Testing PWA & Offline Mode

The service worker is registered **only in production builds** (`import.meta.env.PROD`), not during `npm run dev`.

```bash
# Typecheck, run tests, and build production bundle
npm run lint
npm test
npm run build

# Serve the production build locally
npm run preview
```

Open the preview URL in Chrome/Edge DevTools:
1. Check **Application → Manifest** to verify metadata and icons.
2. Check **Application → Service Workers** to confirm `/sw.js` is active and running.
3. Check **Application → Cache Storage** to inspect `civicpulse-precache-*`.
4. Switch **Network → Offline** (or check *Offline* in Service Workers), refresh the page, verify the TopBar shows `OFFLINE MODE • LOCAL DATA`, and confirm local reports remain viewable and editable.
