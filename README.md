# CivicPulse — Mumbai Hyperlocal Civic Intelligence Command Center 🏙️

CivicPulse is a production-grade, high-density civic intelligence and spatial mapping command center designed for Mumbai open-source contributors (SWoC '27).

## Architecture & Features

- **Dual-Engine Spatial Map (Leaflet)**: Supports MapTiler dark vector tiles (`streets-v2-dark`), Hybrid Satellite view, and automatic graceful fallback to free CARTO dark tiles with zero setup required.
- **Haversine Proximity Duplicate Detector**: Real-time 150-meter proximity warning when reporting new incidents to prevent duplicate submissions.
- **Executive KPI Metric Row**: Dynamically computed total reports, active critical alerts, median resolution time (24.8 hrs), and highest-severity ward.
- **Full Command Center Navigation**: Spatial Live Map, Ward Analytics, Live Incident Feed, Ward Leaderboards, Dispatch & Resolutions, and Audit/PR Review.
- **Interactive Inspector & Status Workflow**: Upvote severity counter with `localStorage` persistence, timeline tracker (`Reported` → `Verified` → `Dispatched` → `In Progress` → `Resolved`), and local discussion threads.

---

## Local Setup & Quickstart

1. **Clone and install dependencies**:
   ```bash
   git clone https://github.com/swoc/civicpulse-mumbai.git
   cd civicpulse-mumbai
   npm install
   ```

2. **Configure Optional Map API Key**:
   Copy `.env.example` to `.env` and optionally add your MapTiler API key:
   ```bash
   cp .env.example .env
   ```
   *(Note: If no key is provided, CivicPulse automatically falls back to free CARTO dark tiles so the map runs immediately out of the box).*

3. **Start the development server**:
   ```bash
   npm run dev
   ```
   Navigate to `http://localhost:3000`.
