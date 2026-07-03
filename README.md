# 🏍️ Co-Rider

> **Real-time convoy coordination for synchronized group mobility.**

Co-Rider lets groups of riders create a shared session, see each other's live position on an interactive map, navigate toward a common destination, chat, and broadcast safety alerts — all from any browser, no app installation required.

![Co-Rider Banner](https://images.unsplash.com/photo-1714014167813-131977c9e7bf?w=1200&q=80&fit=crop&auto=format)

---

## 📸 Screenshots

| Homepage | Live Ride Map | Ride History |
|:---:|:---:|:---:|
| ![Homepage](co-rider-docs/ui-demo/corider-homepage..png) | ![Live Map](co-rider-docs/ui-demo/corider-maps_page.png) | ![History](co-rider-docs/ui-demo/corider-history_page.png) |

---

## ✨ Features

| Feature | Description |
|---|---|
| 🗺️ **Live Ride Map** | Leaflet + OpenStreetMap with real-time rider markers, OSRM-powered routes, ETA and distance remaining |
| 📡 **Adaptive Update Optimization (AUO)** | GPS sync frequency adjusts dynamically by speed — 30 s when stopped, 1.5 s at highway speeds — to save battery and bandwidth |
| 🧭 **Shared Destination** | Leader sets a destination via map click or address search; all members receive it instantly |
| 💬 **Group Chat** | Real-time in-session text chat via Socket.IO |
| 🚨 **Safety Alerts** | One-tap Hazard / Breakdown / Stop broadcasts to every member with a map pin |
| 📋 **Session Management** | Create or join with a 6-char code or QR link; up to 50 members, 7-hour session cap |
| 📊 **Trip Summary & History** | Post-ride stats — distance, duration, avg speed, sync score, member breakdown |
| 📱 **Mobile-First** | Full-screen map experience optimized for smartphones; desktop sidebar layout included |

---

## 🛠️ Tech Stack

### Frontend
| Layer | Technology |
|---|---|
| Framework | Next.js 16 (App Router), React 19 |
| Language | TypeScript 5 |
| Styling | Tailwind CSS v4 with custom design tokens |
| Maps | Leaflet.js 1.9, OSRM (routing), Nominatim (geocoding) |
| State | Zustand 5 |
| Realtime | Socket.IO Client 4.8 |
| Forms | React Hook Form 7 + Zod 4 |
| Icons | Lucide React |

### Backend
| Layer | Technology |
|---|---|
| Runtime | Node.js + TypeScript (ESM) |
| Framework | Fastify 5 |
| Realtime | Socket.IO 4.8 |
| Database | Supabase (PostgreSQL) |
| Auth | JWT + Supabase Auth |

### Infrastructure
| Service | Platform |
|---|---|
| Frontend | Vercel |
| Backend | Render |
| Database | Supabase Cloud |
| Notifications | Firebase FCM *(planned)* |

---

## 🧠 Adaptive Update Optimization (AUO)

Traditional location-sharing pings servers at a fixed rate regardless of what's happening. Co-Rider's AUO engine reads rider speed and displacement in real time and picks the right update interval automatically.

```
Speed            →  GPS Interval
─────────────────────────────────
Stopped < 3 km/h →  30 s   (battery saver)
Walking  3–10    →  10 s
Slow    10–30    →   5 s
Normal  30–60    →   3 s   (default)
Fast    60–100   →   2 s
Highway  > 100   → 1.5 s   (maximum precision)

Displacement > 20 m → forces 2 s regardless of speed
```

AUO runs at **two layers**: the client throttles how often it emits, and the server gates which packets actually get broadcast to the room.

---

## 🏗️ Architecture

```
┌─────────────────────────────────────────────┐
│           Browser  (Next.js PWA)            │
│  Leaflet Map · Zustand · Socket.IO Client   │
└──────────────┬──────────────────────────────┘
               │  HTTPS / WSS
     ┌─────────┴──────────┐
     │  REST API          │  WebSocket (Socket.IO)
     │  Fastify           │  Session Rooms
     └─────────┬──────────┘
               │
       ┌───────┴────────┐
       │  Supabase      │
       │  PostgreSQL    │
       └────────────────┘
```

**Zustand stores:**  `auth` · `session` · `map` · `socket` · `ui`

**Socket events:**
- Client → Server: `session:join` `session:leave` `location:update` `chat:message` `alert:broadcast`
- Server → Client: `member:joined` `member:left` `location:broadcast` `chat:message` `alert:received` `destination:updated` `session:warning` `session:ended`

---

## 📁 Project Structure

```
corider-mvp/
├── co-rider-docs/          # PRD, SRD, architecture, design, research
│   └── ui-demo/            # Screenshots and UI reference
└── corider-app/            # Monorepo: frontend + backend
    ├── src/
    │   ├── app/            # Next.js App Router pages
    │   ├── components/     # Shared UI components
    │   ├── features/       # Feature modules (ride-map, etc.)
    │   ├── hooks/          # Custom React hooks (useGeolocation, etc.)
    │   ├── sockets/        # Socket.IO client + emitters
    │   ├── stores/         # Zustand state stores
    │   └── types/          # Shared TypeScript types
    └── server/
        └── src/
            ├── index.ts    # Fastify entry point
            ├── routes/     # REST API routes
            ├── socket/     # Socket.IO handler
            └── lib/        # AUO engine
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js v18+
- npm or yarn

### 1. Clone & install

```bash
git clone <repo-url>
cd corider-mvp/corider-app
npm install
```

### 2. Environment variables

Create `corider-app/.env.local`:

```env
NEXT_PUBLIC_SOCKET_URL=http://localhost:4000
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

### 3. Start the frontend

```bash
cd corider-app
npm run dev
# → http://localhost:3000
```

### 4. Start the backend (separate terminal)

```bash
cd corider-app/server
npm install
npm run dev
# → http://localhost:4000
```

> **Offline mode:** The app works without the backend running. Login and session flows fall back to a localStorage demo user automatically, so you can explore the full UI without any server setup.

---

## 🗺️ Page Inventory

| Route | Page |
|---|---|
| `/` | Landing / marketing |
| `/login` | Email + password login |
| `/register` | Sign up |
| `/dashboard` | Home: groups, create/join session, stats |
| `/groups` | All groups with live indicators |
| `/groups/[id]` | Group detail: members, past rides |
| `/session/create` | Create session with destination picker |
| `/session/join` | Join via 6-char code |
| `/ride/[code]` | Full-screen live ride map *(core experience)* |
| `/chat` | In-session group chat |
| `/rides` | My ride history |
| `/rides/[id]/summary` | Trip summary: stats + insights |
| `/alerts` | Alert feed |
| `/profile` | User profile + stats |
| `/settings` | Preferences |

---

## 🎨 Design System

| Token | Value | Use |
|---|---|---|
| Primary | `#0F4C35` | Buttons, nav, accents |
| Live Green | `#22C55E` | Online status, pulse dot |
| Alert Red | `#E53935` | Alerts, end trip |
| Warning | `#FB8C00` | Warnings |
| Background | `#F8F9FA` | Page background |
| Surface | `#FFFFFF` | Cards, sheets |

Typography: **Inter** throughout — 600–700 for headings, 400–500 for body, tabular nums for HUD data.

---

## 📄 Documentation

Full project docs live in `co-rider-docs/`:

| File | Contents |
|---|---|
| `prd.md` | Product Requirements Document |
| `srd.md` | System Requirements Document |
| `architechture.md` | Component and structural architecture |
| `design.md` | UI/UX design tokens and component specs |
| `tech-stack.md` | Technology decisions and rationale |
| `ui-demo/research.md` | Academic and technical research overview |

---

## 👥 Authors

Built by **Yash Wase**  
Dr. D Y Patil College of Engineering and Innovation, Pune

---

*Built for coordinated exploration.*
