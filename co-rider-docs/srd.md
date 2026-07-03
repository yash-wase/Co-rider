# Co-Rider — Software Requirements Specification (SRD)

## Document Information

| Field         | Value                                           |
| ------------- | ----------------------------------------------- |
| Project Name  | Co-Rider                                        |
| Document Type | Software Requirements Document (SRD)            |
| Version       | 1.0                                             |
| Platform      | Web-First Realtime Convoy Coordination Platform |
| Primary Stack | Next.js + Node.js + Socket.IO                   |
| Status        | MVP Planning                                    |

---

# 1. Introduction

## 1.1 Purpose

This Software Requirements Document defines the functional, non-functional, technical, architectural, and system requirements for Co-Rider.

The document acts as:

* engineering reference
* frontend/backend coordination guide
* realtime system specification
* deployment planning reference
* implementation blueprint

---

## 1.2 Product Overview

Co-Rider is a realtime convoy coordination platform designed for synchronized group mobility.

The platform enables riders to:

* create shared ride sessions
* synchronize live location
* navigate toward shared destinations
* maintain convoy awareness
* broadcast realtime alerts
* monitor group movement dynamically

The system is designed primarily for:

* bike riding groups
* touring convoys
* road trips
* coordinated mobility teams

---

# 2. Project Goals

## Primary Goals

* realtime multi-rider synchronization
* low-latency location sharing
* scalable room-based communication
* mobile-first responsive experience
* efficient bandwidth usage
* optimized battery utilization
* deployable free-tier MVP
* future startup scalability

---

# 3. Scope

## 3.1 Included in MVP

### Authentication

* email/password login
* phone OTP
* session persistence

### Sessions

* create session
* join session
* leave session
* session lifecycle

### Realtime Features

* live rider tracking
* destination synchronization
* realtime alerts
* realtime chat
* rider presence

### Navigation

* shared destination
* personal route rendering
* leader route display
* temporary rider navigation

### Monitoring

* ride dashboard
* ride summary
* ride history
* rider statistics

### UI

* mobile-first responsive web app
* map-centric interface
* realtime overlays

---

## 3.2 Excluded from MVP

* offline routing
* peer-to-peer communication
* wearable integration
* AI prediction engine
* voice calling
* monetization system
* native mobile applications

---

# 4. User Roles

## 4.1 Rider

Capabilities:

* join rides
* share location
* navigate
* send alerts
* use chat
* view convoy state

---

## 4.2 Leader

Additional Capabilities:

* create sessions
* set destination
* end session
* manage ride lifecycle

---

# 5. Functional Requirements

# 5.1 Authentication Requirements

| ID         | Requirement                            |
| ---------- | -------------------------------------- |
| FR-AUTH-01 | User can register using email/password |
| FR-AUTH-02 | User can login securely                |
| FR-AUTH-03 | JWT-based authentication required      |
| FR-AUTH-04 | Session persistence supported          |
| FR-AUTH-05 | Phone OTP supported                    |
| FR-AUTH-06 | Password reset flow available          |

---

# 5.2 Session Requirements

| ID         | Requirement                           |
| ---------- | ------------------------------------- |
| FR-SESS-01 | User can create ride session          |
| FR-SESS-02 | Unique session code generated         |
| FR-SESS-03 | User can join via code or link        |
| FR-SESS-04 | Session leader assigned automatically |
| FR-SESS-05 | Members can leave session             |
| FR-SESS-06 | Leader can end session                |
| FR-SESS-07 | Session duration monitored            |

---

# 5.3 Realtime Location Requirements

| ID        | Requirement                             |
| --------- | --------------------------------------- |
| FR-LOC-01 | GPS updates transmitted in realtime     |
| FR-LOC-02 | Rider markers updated dynamically       |
| FR-LOC-03 | Smooth marker interpolation supported   |
| FR-LOC-04 | Realtime socket communication required  |
| FR-LOC-05 | Connection state indicators visible     |
| FR-LOC-06 | Adaptive GPS update frequency supported |

---

# 5.4 Navigation Requirements

| ID        | Requirement                        |
| --------- | ---------------------------------- |
| FR-MAP-01 | Shared destination synchronization |
| FR-MAP-02 | Personal route rendering           |
| FR-MAP-03 | Leader route visualization         |
| FR-MAP-04 | Recenter controls                  |
| FR-MAP-05 | Rider follow mode                  |
| FR-MAP-06 | Lock camera mode                   |
| FR-MAP-07 | Alert markers displayed            |

---

# 5.5 Chat Requirements

| ID         | Requirement                 |
| ---------- | --------------------------- |
| FR-CHAT-01 | Realtime text messaging     |
| FR-CHAT-02 | Typing indicators           |
| FR-CHAT-03 | Message timestamps          |
| FR-CHAT-04 | Session-specific chat rooms |

---

# 5.6 Alert Requirements

| ID         | Requirement                     |
| ---------- | ------------------------------- |
| FR-ALRT-01 | Riders can broadcast alerts     |
| FR-ALRT-02 | Hazard alerts supported         |
| FR-ALRT-03 | Breakdown alerts supported      |
| FR-ALRT-04 | Stop alerts supported           |
| FR-ALRT-05 | Alert sound/vibration supported |
| FR-ALRT-06 | Alert pins rendered on map      |

---

# 5.7 Ride Summary Requirements

| ID         | Requirement                             |
| ---------- | --------------------------------------- |
| FR-RIDE-01 | Ride summary generated after completion |
| FR-RIDE-02 | Distance statistics displayed           |
| FR-RIDE-03 | Duration statistics displayed           |
| FR-RIDE-04 | Route overview shown                    |
| FR-RIDE-05 | Ride history stored                     |

---

# 6. Non-Functional Requirements

# 6.1 Performance Requirements

| Requirement      | Target        |
| ---------------- | ------------- |
| GPS Latency      | <2 seconds    |
| API Response     | <300ms        |
| Socket Reconnect | <5 seconds    |
| Initial Load     | <3 seconds    |
| Map FPS          | 60 FPS target |

---

# 6.2 Scalability Requirements

MVP should support:

* 10+ riders per session
* multiple active sessions
* realtime socket communication

Future scaling:

* distributed sockets
* Redis pub/sub
* horizontal scaling

---

# 6.3 Security Requirements

Requirements:

* HTTPS-only
* JWT authentication
* route protection
* input validation
* rate limiting
* secure socket authentication

---

# 6.4 Reliability Requirements

| Requirement       | Target              |
| ----------------- | ------------------- |
| Uptime            | 99% MVP             |
| Session Recovery  | Automatic reconnect |
| State Persistence | Required            |

---

# 7. Technical Requirements

# 7.1 Frontend Stack

| Layer      | Technology       |
| ---------- | ---------------- |
| Framework  | Next.js          |
| Language   | TypeScript       |
| Styling    | Tailwind CSS     |
| Components | shadcn/ui        |
| Maps       | Leaflet.js       |
| State      | Zustand          |
| Realtime   | Socket.IO Client |

---

# 7.2 Backend Stack

| Layer     | Technology    |
| --------- | ------------- |
| Runtime   | Node.js       |
| Framework | Fastify       |
| Realtime  | Socket.IO     |
| Database  | Supabase      |
| Auth      | Supabase Auth |

---

# 7.3 Mapping Stack

| Layer         | Technology       |
| ------------- | ---------------- |
| Map Rendering | Leaflet          |
| Tiles         | OpenStreetMap    |
| Routing       | OpenRouteService |

---

# 8. System Architecture Requirements

## Frontend Responsibilities

* UI rendering
* GPS capture
* map rendering
* state management
* realtime socket handling
* interaction logic

---

## Backend Responsibilities

* authentication
* socket orchestration
* session management
* AUO processing
* alert broadcasting
* ride lifecycle management

---

## Database Responsibilities

Store:

* users
* sessions
* alerts
* ride summaries
* ride history
* preferences

DO NOT continuously store live GPS stream.

---

# 9. Realtime Communication Requirements

# 9.1 Socket Events

## Client → Server

```text
session:join
session:leave
location:update
chat:message
alert:broadcast
```

---

## Server → Client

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

# 10. Adaptive Update Optimization (AUO)

## Purpose

AUO dynamically controls location update frequency using:

* rider speed
* convoy spread
* movement divergence
* inter-rider distance

---

## Expected Behavior

### Stable Convoy

Reduce update frequency.

### High Divergence

Increase update frequency.

---

## Expected Benefits

* lower bandwidth usage
* lower battery drain
* scalable realtime performance
* reduced unnecessary synchronization

---

# 11. Responsive Design Requirements

## Primary Device Targets

| Device | Resolution |
| ------ | ---------- |
| Mobile | 360x800    |
| Mobile | 390x844    |
| Mobile | 412x915    |

---

## Layout Rules

### Mobile

* bottom navigation
* floating actions
* bottom sheets
* full-screen map

### Desktop

* expanded panels
* sidebars
* wider layouts

---

# 12. UI/UX Requirements

## Design Principles

The interface must feel:

* modern
* operational
* minimal
* responsive
* outdoor-readable
* startup-grade

---

## Visual Requirements

| Element    | Style                |
| ---------- | -------------------- |
| Theme      | Forest Green + White |
| Cards      | Rounded              |
| Controls   | Floating             |
| Navigation | Mobile-first         |
| Typography | Inter                |

---

# 13. Offline & Weak Network Requirements

## On Disconnect

System must:

* preserve map state
* show reconnect state
* maintain local UI

---

## On Reconnect

System must:

* restore session state
* resync rider positions
* reconnect sockets automatically

---

# 14. Deployment Requirements

| Layer         | Platform     |
| ------------- | ------------ |
| Frontend      | Vercel       |
| Backend       | Render       |
| Database      | Supabase     |
| Notifications | Firebase FCM |

---

# 15. Constraints

## MVP Constraints

* free-tier infrastructure only
* no paid APIs initially
* optimized routing usage
* lightweight realtime architecture

---

## Engineering Constraints

* avoid excessive rerenders
* avoid database GPS spam
* avoid unnecessary routing calls
* optimize mobile performance

---

# 16. Risks

| Risk                            | Impact |
| ------------------------------- | ------ |
| Browser GPS limitations         | High   |
| Mobile browser throttling       | High   |
| Socket disconnects              | Medium |
| Free-tier limits                | Medium |
| Background tracking limitations | Medium |

---

# 17. Future Scope

Planned future improvements:

* AI ride intelligence
* predictive synchronization
* wearable integration
* native mobile applications
* advanced ride analytics
* offline-aware synchronization
* convoy AI insights

---

# 18. Final System Definition

Co-Rider is defined as:

> a realtime distributed convoy synchronization platform designed for coordinated group mobility.

The system prioritizes:

* synchronization
* situational awareness
* realtime responsiveness
* scalable communication
* adaptive optimization
* mobile-first usability

The MVP architecture is intentionally:

* lightweight
* scalable
* free-tier deployable
* extensible for future startup growth.
