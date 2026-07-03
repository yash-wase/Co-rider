# Co-Rider — System Architecture Document

## Version

1.0

## Project Type

Web-first Real-Time Convoy Coordination Platform

---

# 1. System Overview

Co-Rider is a web-first realtime convoy coordination platform designed for synchronized group mobility.

The platform enables multiple riders to:

* create shared ride sessions
* share live location
* navigate toward a common destination
* maintain convoy synchronization
* broadcast safety alerts
* monitor group movement in realtime

Unlike traditional navigation systems focused on individual routing, Co-Rider operates as a synchronized multi-user mobility environment.

The architecture is designed to support:

* realtime communication
* low-latency location synchronization
* scalable session-based communication
* mobile-first responsive UI
* future native-app extensibility

---

# 2. Architectural Goals

## Primary Goals

* mobile-first web architecture
* realtime synchronization
* scalable room-based communication
* low-cost/free MVP deployment
* clean separation of concerns
* backend extensibility
* future scalability
* minimal API overhead
* optimized GPS synchronization

---

# 3. High-Level Architecture

```text
┌──────────────────────────────────────────────┐
│                CLIENT LAYER                 │
│                                              │
│  Next.js Web App (Mobile-First PWA)         │
│                                              │
│  • UI Rendering                             │
│  • State Management                         │
│  • Leaflet Map                              │
│  • GPS Capture                              │
│  • Socket.IO Client                         │
│  • API Communication                        │
└──────────────────────────────────────────────┘
                     │
                     │ HTTPS + WSS
                     ▼
┌──────────────────────────────────────────────┐
│              APPLICATION SERVER             │
│                                              │
│          Node.js + Fastify Backend          │
│                                              │
│  • REST APIs                                │
│  • Authentication                           │
│  • Session Management                       │
│  • Alert Management                         │
│  • Ride Lifecycle                           │
│  • WebSocket Gateway                        │
│  • AUO Engine                               │
└──────────────────────────────────────────────┘
                     │
                     ▼
┌──────────────────────────────────────────────┐
│               REALTIME LAYER                │
│                                              │
│                Socket.IO                    │
│                                              │
│  • Session Rooms                            │
│  • GPS Broadcast                            │
│  • Alerts                                   │
│  • Presence Tracking                        │
│  • Chat Synchronization                     │
└──────────────────────────────────────────────┘
                     │
                     ▼
┌──────────────────────────────────────────────┐
│                DATABASE LAYER               │
│                                              │
│                 Supabase                    │
│                                              │
│  PostgreSQL + Authentication                │
│                                              │
│  • Users                                    │
│  • Sessions                                 │
│  • Groups                                   │
│  • Ride History                             │
│  • Alerts                                   │
│  • Chat History                             │
└──────────────────────────────────────────────┘
```

---

# 4. Frontend Architecture

## 4.1 Frontend Stack

| Layer      | Technology       |
| ---------- | ---------------- |
| Framework  | Next.js          |
| Language   | TypeScript       |
| Styling    | Tailwind CSS     |
| Components | shadcn/ui        |
| State      | Zustand          |
| Maps       | Leaflet.js       |
| Routing    | OpenRouteService |
| Realtime   | Socket.IO Client |

---

## 4.2 Frontend Responsibilities

The frontend handles:

* UI rendering
* responsive layouts
* GPS access
* realtime rider visualization
* map rendering
* route display
* socket communication
* local state management
* interaction handling

---

## 4.3 Frontend Folder Structure

```text
src/
│
├── app/
├── components/
├── features/
├── hooks/
├── services/
├── sockets/
├── stores/
├── types/
├── utils/
├── lib/
└── styles/
```

---

# 5. Backend Architecture

## 5.1 Backend Stack

| Layer          | Technology    |
| -------------- | ------------- |
| Runtime        | Node.js       |
| Framework      | Fastify       |
| Language       | TypeScript    |
| Realtime       | Socket.IO     |
| Database       | Supabase      |
| Authentication | Supabase Auth |

---

## 5.2 Backend Responsibilities

The backend handles:

* authentication
* session creation
* session lifecycle
* realtime synchronization
* AUO processing
* alert broadcasting
* ride history
* chat persistence
* authorization
* route orchestration

---

# 6. API Architecture

## 6.1 REST API Responsibilities

REST APIs are used for:

* authentication
* session management
* persistent data
* profile management
* ride history
* settings

---

## 6.2 WebSocket Responsibilities

Sockets are used for:

* live GPS updates
* realtime alerts
* rider presence
* live chat
* destination synchronization
* session warnings

---

# 7. Realtime Architecture

## 7.1 Core Realtime Concept

Every ride session acts as:

* a Socket.IO room
* a realtime synchronization container

All riders inside a session subscribe to the same realtime room.

---

## 7.2 Core Socket Events

### Client → Server

```text
session:join
session:leave
location:update
chat:message
alert:broadcast
```

---

### Server → Client

```text
member:joined
member:left
location:broadcast
chat:message
alert:received
destination:updated
session:warning
session:ended
```

---

## 7.3 GPS Synchronization Flow

```text
GPS Capture
    ↓
Socket Emit
    ↓
Backend Validation
    ↓
AUO Processing
    ↓
Broadcast to Session Room
    ↓
Client Marker Update
```

---

# 8. Adaptive Update Optimization (AUO)

## 8.1 Purpose

AUO dynamically adjusts GPS synchronization frequency based on:

* rider speed
* movement divergence
* inter-rider distance
* convoy spread

The goal is to:

* reduce unnecessary updates
* minimize bandwidth usage
* improve battery efficiency
* maintain synchronization accuracy

---

## 8.2 AUO Logic

### Low Movement

If:

* riders remain close together
* movement is stable

Then:

* update frequency decreases

---

### High Divergence

If:

* riders separate
* speed changes significantly
* route divergence increases

Then:

* update frequency increases

---

## 8.3 Benefits

* reduced network load
* lower battery drain
* scalable realtime architecture
* optimized mobile performance

---

# 9. Database Architecture

## 9.1 Database Stack

| Layer    | Technology    |
| -------- | ------------- |
| Database | PostgreSQL    |
| Provider | Supabase      |
| Auth     | Supabase Auth |

---

## 9.2 Core Entities

### Users

Stores:

* account information
* profile
* preferences
* statistics

---

### Sessions

Stores:

* session metadata
* leader info
* session state
* destination

---

### Groups

Stores:

* rider groups
* memberships
* group history

---

### Ride History

Stores:

* completed rides
* summaries
* statistics

---

### Alerts

Stores:

* hazard alerts
* stop alerts
* breakdown alerts

---

# 10. IMPORTANT DATABASE RULE

## DO NOT store live GPS stream continuously.

Correct flow:

```text
GPS → Socket.IO → Broadcast
```

NOT:

```text
GPS → Database → Broadcast
```

The database is used only for:

* persistence
* summaries
* history
* metadata

---

# 11. Maps Architecture

## 11.1 Mapping Stack

| Layer     | Technology       |
| --------- | ---------------- |
| Rendering | Leaflet.js       |
| Map Tiles | OpenStreetMap    |
| Routing   | OpenRouteService |

---

## 11.2 Map Responsibilities

The map layer handles:

* rider markers
* route rendering
* destination markers
* alert markers
* map controls
* camera behavior

---

## 11.3 Rendering Rules

Render only:

* my route
* leader route
* rider markers
* temporary rider routes

Avoid:

* constant rerendering
* unnecessary rider-to-rider routes
* excessive overlays

---

# 12. Authentication Architecture

## Authentication Methods

Current MVP:

* email/password
* phone OTP

Future:

* Google OAuth
* Apple Login

---

## Authentication Flow

```text
Client Login
    ↓
Backend Validation
    ↓
Supabase Auth
    ↓
JWT Issued
    ↓
Session Established
```

---

# 13. State Management Architecture

## Zustand Stores

### Auth Store

Stores:

* tokens
* user profile
* auth state

---

### Session Store

Stores:

* active ride session
* session members
* destination

---

### Map Store

Stores:

* rider markers
* routes
* map camera state

---

### Socket Store

Stores:

* socket connection state
* realtime events
* presence state

---

### UI Store

Stores:

* modals
* bottom sheets
* overlays
* notifications

---

# 14. Offline & Weak Network Strategy

## On Disconnect

The system should:

* preserve last known state
* keep map visible
* continue local GPS tracking
* display reconnect status

---

## On Reconnect

The system should:

* resync session
* restore rider positions
* restore socket state

---

## NOT INCLUDED IN MVP

* offline routing
* peer-to-peer communication
* mesh networking

---

# 15. Notification Architecture

## Notification Types

* hazard alerts
* breakdown alerts
* stop alerts
* session warnings
* ride completion

---

## Notification Channels

| Type        | Channel       |
| ----------- | ------------- |
| Active Ride | In-App Socket |
| Background  | Firebase FCM  |

---

# 16. Deployment Architecture

## MVP Deployment

| Layer         | Platform     |
| ------------- | ------------ |
| Frontend      | Vercel       |
| Backend       | Render       |
| Database      | Supabase     |
| Notifications | Firebase FCM |

---

# 17. Scalability Strategy

## MVP Target

Supports:

* ~10 concurrent riders per session
* moderate realtime traffic
* free-tier infrastructure

---

## Future Scaling

Future improvements may include:

* Redis pub/sub
* distributed socket scaling
* self-hosted routing
* multi-region deployment
* edge synchronization

---

# 18. Security Architecture

## Security Measures

* HTTPS-only communication
* JWT authentication
* protected routes
* session authorization
* rate limiting
* input validation
* socket authentication

---

# 19. Engineering Principles

## ALWAYS

* optimize for mobile first
* keep map rendering lightweight
* separate realtime and REST state
* minimize unnecessary API calls
* preserve socket responsiveness
* keep interactions glanceable

---

## NEVER

* store every GPS ping in database
* rerender full map on each update
* overload UI with controls
* compute unnecessary routes
* tightly couple UI with backend logic

---

# 20. Final Product Direction

Co-Rider is architected as:

> a realtime distributed synchronization platform for coordinated mobility.

The system is intentionally:

* event-driven
* mobile-first
* map-centric
* realtime-oriented
* scalable
* extensible
* startup-ready

The architecture prioritizes:

* synchronization
* situational awareness
* coordination
* realtime responsiveness
* efficient mobility communication
