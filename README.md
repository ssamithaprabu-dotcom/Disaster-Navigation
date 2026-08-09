# SafeRoute AI — AI-Powered Disaster Road-Hazard Routing Platform

> **Detect. Decide. Reroute. Stay Safe.**
> *"Don't just find the fastest route. Find the safest route."*

---

## 1. Problem Statement

During environmental disasters such as flash floods, landslides, storm surges, fallen trees, and roadbed collapses, conventional GPS navigation applications continue directing emergency vehicles and citizens toward standard high-speed arterial roads. 

Because these legacy routing engines lack real-time structural hazard intelligence, first responders face catastrophic delays:
* **Ambulances** stranded in flooded underpasses and rising water levels.
* **Fire & Rescue teams** blocked by fallen powerlines and uprooted trees.
* **Police & Evacuation Convoys** arriving at collapsed bridges and sinkholes.
* **Citizens & Displaced Families** trapped in low-lying impassable corridors.

---

## 2. The SafeRoute AI Solution

**SafeRoute AI** is a next-generation emergency-response navigation and hazard intelligence platform. It bridges the gap between real-time computer vision hazard detection and disaster-aware navigation routing:

```text
Hazard Report (Image / Sensor / Drone)
                  ↓
       AI Vision Hazard Detection
                  ↓
       Confidence + Risk Scoring
                  ↓
       Live Disaster Heatmap & Buffers
                  ↓
       Unsafe Road Collision Detection
                  ↓
      AI Safe Route Dynamic Bypass
                  ↓
     Live Turn-by-Turn Emergency HUD
```

---

## 3. Key Capabilities & Features

1. **Live Disaster Map (`/dashboard`)**:
   - High-contrast tactical Leaflet map centered on Chennai, Tamil Nadu.
   - Interactive SVG hazard pins with pulsing radar rings (Red: High Risk, Amber: Medium Risk, Green: Passable).
   - Proactive Route Hazard Alerts alerting users 1.2 km ahead before entering hazard zones.
   - Live filterable Active Hazards panel (filter by severity & real-time search).

2. **AI Road Hazard Reporting (`/report`)**:
   - Geolocation locking & click-on-map coordinate pinning.
   - Drag-and-drop road condition image uploader with pre-packaged disaster test samples.
   - Multi-step AI computer vision scanning simulation (water accumulation, structural collapse, vehicle clearance).
   - 1-click submission with instantaneous synchronization to city-wide map markers and persistent `localStorage`.

3. **AI Vision Detection Workbench (`/ai-analysis`)**:
   - Optical sensor ingestion viewer with scanning reticles and HUD overlays.
   - Real-time confidence scoring gauge (85%–98%) and severity rating.
   - Structured detection indicator checkmarks (water accumulation, road obstruction, accessibility degradation).
   - Instant-test disaster gallery (Flooded Highway, Sinkhole Collapse, Storm Debris, Uprooted Tree, Clear Road).

4. **Emergency Safe Routing (`/emergency`) — *Hero Feature***:
   - Origin & emergency destination selection (Trauma Centers, Fire Rescue HQ, Police Commissionerate).
   - Direct comparison between **Normal Route** (12 min, High Risk, UNSAFE, traverses flood zone) vs. **AI Safe Route** (17 min, Low Risk, RECOMMENDED, bypasses hazards via high-ground corridors).
   - Interactive Leaflet Multi-Route map visually rendering danger dashed lines vs glowing green/purple safe detour paths.
   - **Interactive Live Navigation HUD**: Turn-by-turn guidance, simulated GPS waypoint progression, dynamic hazard scanner, and ETA countdown.

5. **Disaster Intelligence & Analytics (`/disaster-dashboard`)**:
   - KPI telemetry (Active Hazards, Flood Zones, Blocked Roads, Reports Today).
   - Interactive SVG charts: Category distribution, Risk severity breakdown, and 12-hour incident surge timelines.
   - High-Risk Zones corridor matrix and live multi-source ingestion feed (AI Vision, Citizen, Civil Defense).
   - Instant JSON data export for incident commander reporting.

6. **System Settings (`/settings`)**:
   - Toggles for Push Notifications, Geolocation Tracking, Flash Alerts, and Dynamic Auto-Rerouting.
   - Navigation profile switcher: **Citizen Commuter** vs. **Ambulance / Emergency Responder Priority**.
   - Map theme styles (Dark Tactical Radar vs. Standard High Contrast).
   - Local state cache management and factory baseline reset.

---

## 4. Technology Stack

### Frontend & UI
* **React 18 / 19** + **Vite**
* **Tailwind CSS** (Custom emergency response SaaS dark palette: `#0B1020` primary bg, `#111827` secondary bg, `#151B2E` cards, `#6C5CE7` accent, `#22C55E` success, `#EF4444` danger)
* **React Leaflet** + **Leaflet** (OpenStreetMap tiles with dark tactical filter)
* **React Router DOM v6**
* **Lucide React** (Modern high-contrast iconography)

### Architecture & Data Layer
* **React Context (`AppContext.jsx`)** for unified global state.
* **Modular Services**:
  - `aiService.js`: Simulated computer vision deep learning inference pipeline.
  - `hazardService.js`: CRUD management with `localStorage` persistence.
  - `routingService.js`: Multi-waypoint route generator and hazard intersection evaluator.

---

## 5. Prototype vs. Future Production Scalability

| Component | SafeRoute AI Prototype | Future Production Scale Architecture |
| :--- | :--- | :--- |
| **Routing Engine** | Algorithmic coordinate generator with hazard intersection avoidance | Self-hosted **OSRM**, **GraphHopper**, or **Valhalla** with dynamic cost matrix & road polygon blocking |
| **AI Vision Model** | Simulated multi-stage inference pipeline with realistic heuristics | Fine-tuned **YOLOv10 / PyTorch** models or **Gemini 1.5 Pro / GPT-4o Vision API** |
| **Spatial Database** | Browser `localStorage` + In-memory state cache | **PostgreSQL 16 + PostGIS** for spatial queries (`ST_DWithin`, `ST_Intersects`) |
| **Live Telemetry** | React event emitters + simulated timer feeds | **Apache Kafka** / **MQTT** broker + **WebSockets (Socket.io)** |
| **Data Ingestion** | User uploads + preset sensor datasets | Government flood gauge IoT sensors, Sentinel-2 satellite imagery, Twitter/X emergency scraping |
| **Cloud Hosting** | Vite Local / Vercel / Netlify | **Kubernetes (EKS/GKE)** + Docker microservices architecture |

---

## 6. Quickstart & Local Installation

Clone the repository and start the development server:

```bash
# 1. Install dependencies
npm install

# 2. Run local development server
npm run dev
```

Open your browser and navigate to:
```
http://localhost:5173
```

---

## 7. End-to-End Demo Workflow

1. **Dashboard (`/dashboard`)**: Inspect live hazards on Chennai map. Note the active flood on Anna Salai.
2. **Report Hazard (`/report`)**: Select a sample disaster image (e.g. *Flooded Highway*), click **🤖 Analyze with AI**, observe scanning progress, and click **Confirm & Report Hazard**.
3. **Verify Map Sync**: Return to `/dashboard` — your newly reported hazard is immediately live on the map and active hazards list.
4. **Emergency Rerouting (`/emergency`)**: Select *Government General Hospital*, click **Calculate Safe Route**.
5. **Compare Routes**: Observe the red normal route cutting through flood blockage vs the green AI Safe Route detour.
6. **Start Live Navigation**: Click **🚑 Start Safe Navigation** to launch the turn-by-turn simulated GPS HUD!
7. **Analytics (`/disaster-dashboard`)**: View live category charts and export incident reports as JSON.

---

## 8. License

Developed for disaster management research and emergency response innovation.
