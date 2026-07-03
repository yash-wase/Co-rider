# 🏍️ Co-Rider — Tech Stack & Design System Recommendation

Based on the UI screens you've shared and the detailed project description, here is a comprehensive **Tech + Design choice document** tailored specifically for Co-Rider's real-time convoy coordination needs.

---

## 🎨 PART 1 — DESIGN CHOICES (Derived from Your UI)

### 1.1 Visual Identity Analysis

Your mockups reveal a clean, trust-driven aesthetic perfect for a safety-critical riding app. Here's the design language I'm extracting and recommending:

| Design Element | Specification | Why It Works |
|---|---|---|
| **Primary Color** | Forest Green `#1B5E3F` / `#0F4C35` | Conveys safety, navigation (highway signage), nature/outdoor riding |
| **Accent Green** | `#2E7D32` | Used for CTAs, "Live" indicators, completion states |
| **Background** | Off-white `#F8F9FA` / Pure White `#FFFFFF` | Maximizes map readability under sunlight |
| **Alert Red** | `#E53935` | Hazard alerts, emergency states |
| **Warning Amber** | `#FB8C00` | Breakdown, caution states |
| **Text Primary** | `#1A1A1A` | High contrast for outdoor visibility |
| **Text Secondary** | `#6B7280` | Metadata, timestamps |

### 1.2 Typography System

```
Headings    → Inter / SF Pro Display (Bold 600-700)
Body        → Inter / Roboto (Regular 400, Medium 500)
Numeric/HUD → SF Mono / Roboto Mono (for speed, distance, ETA)
```

The numeric data (speed `45 km/h`, distance `15.6 km`, ETA `23 min`) should use **tabular numerals** so values don't jitter when updating in real-time.

### 1.3 Component Design Tokens

| Component | Style Choice |
|---|---|
| **Cards** | 16px border-radius, subtle shadow `0 2px 8px rgba(0,0,0,0.06)` |
| **Buttons (Primary)** | Filled dark green, 12px radius, 48px height (glove-friendly) |
| **Buttons (Secondary)** | Outlined green, white fill |
| **Icons** | Lucide / Feather Icons (2px stroke) — clean, modern |
| **Avatars** | Circular, 32-40px, stacked with -8px overlap |
| **Map Pins** | Custom SVG with rider initials + status dot |

### 1.4 UX Patterns Worth Highlighting

Looking at your screens, these patterns are particularly strong and should be preserved:

- **Live status indicator** (green dot + "Live" text) on Weekend Ride card — universal language for real-time
- **Bottom-sheet ETA card** on Ride Map (`23 min · 15 km · 1:30 PM ETA · 82%`) — keeps critical info accessible without obscuring map
- **AI Insights cards** in Trip Summary — great for engagement and retention
- **Voice Guide quick action** — essential for hands-free riding

---

## ⚙️ PART 2 — TECH STACK RECOMMENDATIONS

### 2.1 Mobile App Layer

| Concern | Recommendation | Rationale |
|---|---|---|
| **Framework** | **React Native (Expo)** or **Flutter** | Cross-platform; both have mature map + WebSocket libraries. Flutter wins on 60fps map rendering; RN wins on ecosystem |
| **State Management** | Zustand (RN) / Riverpod (Flutter) | Lightweight, perfect for real-time state streams |
| **Maps SDK** | **Mapbox GL Native** | Custom styling, vector tiles (offline-ready), 60% cheaper than Google Maps at scale, better for custom rider pins |
| **Location Services** | `react-native-background-geolocation` / `geolocator` (Flutter) | Battery-optimized background GPS, motion-based throttling |
| **WebSocket Client** | `socket.io-client` | Auto-reconnect, fallback transport |
| **Local Storage** | MMKV (RN) / Hive (Flutter) | Faster than AsyncStorage for caching ride state |
| **Push Notifications** | Firebase Cloud Messaging (FCM) | For alerts when app is backgrounded |

### 2.2 Backend Architecture

```
┌─────────────────────────────────────────────┐
│         CLIENT (React Native / Flutter)     │
└─────────────────┬───────────────────────────┘
                  │
        ┌─────────┴──────────┐
        │                    │
   WebSocket             REST API
        │                    │
┌───────▼─────────┐  ┌──────▼──────────┐
│ Socket.IO Layer │  │ Express/Fastify │
│   (Real-time)   │  │   (Control)     │
└───────┬─────────┘  └──────┬──────────┘
        │                    │
        └─────────┬──────────┘
                  │
        ┌─────────▼──────────┐
        │   Redis (Pub/Sub)  │ ← Location streams, session state
        └─────────┬──────────┘
                  │
        ┌─────────▼──────────┐
        │  Supabase/Postgres │ ← User profiles, ride history
        └────────────────────┘
```

| Layer | Technology | Why |
|---|---|---|
| **Runtime** | Node.js 20 + TypeScript | Aligns with your stated choice; type safety for socket events |
| **Web Framework** | **Fastify** over Express | 2x faster, schema validation built-in |
| **Real-Time** | **Socket.IO** with Redis adapter | Rooms map perfectly to "ride sessions"; horizontal scaling via Redis |
| **Cache / Pub-Sub** | **Redis** (Upstash for serverless) | <5ms reads for live location, geospatial commands (`GEOADD`, `GEORADIUS`) |
| **Database** | **Supabase (Postgres + PostGIS)** | You already chose this; PostGIS handles route geometry natively |
| **Auth** | Supabase Auth + JWT | Email/password now, easy Google/OTP later (matches your roadmap) |
| **Object Storage** | Supabase Storage | Profile pics, ride snapshots |

### 2.3 Real-Time Location Strategy (Critical Path)

Given GPS updates every 2–5 seconds across N riders, here's the recommended flow:

```
Rider GPS  →  WebSocket emit  →  Node.js receiver
                                       ↓
                            Redis GEOADD (room:RIDE_ID)
                                       ↓
                            Broadcast to room subscribers
                                       ↓
                            (Async) Sample to Postgres every 30s
                                       ↓
                            For ride history / analytics
```

**Optimizations:**
- **Throttling**: Send updates only when displacement > 5m OR speed changed >10%
- **Delta encoding**: Send `[lat_delta, lng_delta]` instead of full coords
- **Binary protocol**: Use MessagePack over JSON (30-40% smaller payloads)
- **Geofence broadcast**: Only broadcast to riders within 5km radius initially

### 2.4 Map & Routing

| Need | Service | Cost Note |
|---|---|---|
| **Base Map Tiles** | Mapbox (custom green-themed style) | $0.50 per 1k loads; cache aggressively |
| **Routing** | Mapbox Directions API | Compute leader's route ONCE, share to all riders (your "Intelligent Route Visualization" insight is gold here) |
| **Geocoding** | Mapbox Geocoding | For "Select on Map" destination flow |
| **ETA Updates** | Client-side calculation from route polyline + current speed | Avoid hitting routing API every minute |

### 2.5 Session & Lifecycle Management

For your 7-hour session cap, implement a **state machine**:

```
ACTIVE → WARNING (6h) → COUNTDOWN (6.5h) → PAUSED (7h) → ENDED
```

Use **BullMQ** (Redis-backed job queue) to schedule the transitions per `ride_id`. This is more reliable than `setTimeout` which won't survive server restarts.

### 2.6 DevOps & Infrastructure

| Layer | Choice |
|---|---|
| **API Hosting** | Fly.io or Railway (low-latency edge regions for WebSockets) |
| **Mobile CI/CD** | EAS Build (Expo) / Codemagic (Flutter) |
| **Monitoring** | Sentry (crashes) + Grafana Cloud (metrics) + Logtail (logs) |
| **Realtime Health** | Socket.IO Admin UI for live debugging |

---

## 📐 PART 3 — SCREEN-BY-SCREEN TECH MAPPING

| Screen | Key Tech Considerations |
|---|---|
| **1. Home Dashboard** | Cached group list (offline-first); WebSocket subscription to "Live" group statuses only |
| **2. Live Ride Map** | Mapbox + custom annotation views; throttled re-renders using `requestAnimationFrame`; voice mic uses Speech-to-Text API |
| **3. Trip Summary** | Aggregate from PostGIS query; AI Insights via OpenAI/Gemini summarization on ride telemetry |
| **4. Groups List** | Paginated REST; presence via Socket.IO room counts |
| **5. Create Session** | Form validation with Zod; geocoding autocomplete |
| **6. Join Session** | 6-digit OTP-style code (Redis TTL = 24h); QR via `qrcode.react` |
| **7. Group Chat** | Separate Socket.IO namespace; message persistence in Postgres with cursor pagination |
| **8. Alerts** | FCM push + in-app toast; alerts table partitioned by ride_id |
| **9. Profile** | Standard CRUD; Supabase Storage for avatar |
| **10. My Rides** | Postgres query with date filters; route preview from cached polyline |
| **11. Settings** | Local MMKV storage; voice guide ties to TTS engine selection |

---

## 🎯 PART 4 — KEY ARCHITECTURE DECISIONS TO LOCK IN EARLY

1. **Single source of truth for location = Redis**, Postgres is only for replay/history. Don't write every GPS ping to Postgres.
2. **Leader's route is broadcast, not recomputed per rider** — saves 90% of routing API calls.
3. **WebSocket rooms = ride sessions** — Socket.IO's room primitive maps 1:1 to your domain.
4. **Abstract the database** behind a repository layer from day 1 (your spec already calls this out — excellent foresight for migrating off Supabase later).
5. **Battery first**: Adaptive GPS sampling rate based on speed (stopped = 30s, slow = 5s, highway = 2s).

---

## ✅ Recommended Final Stack Summary

```
Frontend:   React Native (Expo) + Mapbox + Zustand + Socket.IO Client
Backend:    Node.js + TypeScript + Fastify + Socket.IO + BullMQ
Realtime:   Redis (Upstash) with Pub/Sub + Geospatial commands
Database:   Supabase (Postgres + PostGIS) with repository abstraction
Maps:       Mapbox (tiles + routing + geocoding)
Auth:       Supabase Auth (email → expand to OAuth/OTP)
DevOps:     Fly.io + EAS Build + Sentry
Design:     Forest Green theme, Inter font, Lucide icons, 16px radii
```
