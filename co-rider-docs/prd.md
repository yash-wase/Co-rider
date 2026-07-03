# 📄 Product Requirements Document (PRD)
## **Co-Rider Web — Real-Time Convoy Coordination Platform**

---

**Document Version:** 1.0
**Product Name:** Co-Rider (Web Application)
**Document Type:** Product Requirements Document
**Status:** Draft for Engineering Review
**Owner:** Product Team
**Last Updated:** May 2026

---

## 1. Executive Summary

**Co-Rider Web** is the browser-based version of the Co-Rider convoy coordination platform, delivering real-time group ride synchronization through any modern web browser — desktop, tablet, or mobile. The web app eliminates installation friction, enables instant participation via shareable links, and serves as the foundation for the eventual native mobile experience.

The platform allows riders to create or join a shared "ride session," see each member's live location on a map, navigate toward a common destination, communicate via in-ride chat, and broadcast safety alerts — all within a synchronized digital convoy environment.

### Vision Statement
> *"Turn every group ride into a synchronized, safe, and connected experience — accessible from any browser, with zero installation barriers."*

---

## 2. Goals & Success Metrics

### 2.1 Primary Goals

| Goal | Description |
|---|---|
| **G1** | Deliver a fully functional real-time convoy web experience |
| **G2** | Reduce time-to-ride from sign-up to live session under 90 seconds |
| **G3** | Support 50 concurrent riders per session with <2s location latency |
| **G4** | Achieve 99.5% uptime during peak ride hours |
| **G5** | Establish a scalable foundation for native mobile apps |

### 2.2 Success Metrics (KPIs)

| Metric | Target (3 months post-launch) |
|---|---|
| Daily Active Users (DAU) | 5,000+ |
| Sessions created per day | 500+ |
| Avg. riders per session | 4.5 |
| Avg. session duration | 90 minutes |
| Real-time location latency | < 2 seconds (P95) |
| Session crash rate | < 0.5% |
| User retention (Week 4) | > 35% |
| Net Promoter Score (NPS) | > 45 |

---

## 3. Target Audience & Personas

### 3.1 Primary Personas

**Persona 1 — "The Lead Rider" (Arjun, 32)**
- Organizes weekend bike trips with 5–10 friends
- Frustrated by riders getting lost in traffic
- Needs: Easy session creation, ability to track everyone, set destination

**Persona 2 — "The Group Member" (Sneha, 26)**
- Joins rides occasionally, less tech-savvy
- Needs: Frictionless joining via link/code, clear map view, safety alerts

**Persona 3 — "The Tour Coordinator" (Rajesh, 45)**
- Manages large touring groups (15+ riders)
- Needs: Monitoring dashboard, alert broadcasting, session control

### 3.2 Use Cases

- Weekend biking groups
- Long-distance touring convoys
- Adventure/off-road group rides
- Cycling clubs and events
- Cab/taxi convoy coordination (secondary)
- Family road trips with multiple vehicles

---

## 4. Scope

### 4.1 In-Scope (MVP — Web App v1.0)

✅ User authentication (email/password)
✅ Ride session creation and joining
✅ Real-time location sharing via browser Geolocation API
✅ Live map with rider markers
✅ Shared destination navigation
✅ Group chat (text only)
✅ Safety alert broadcasting (3 types: Hazard, Breakdown, Stop)
✅ Session lifecycle management (7-hour cap)
✅ Trip summary post-ride
✅ Ride history
✅ Responsive design (desktop + mobile browser)
✅ PWA support (installable, offline shell)

### 4.2 Out-of-Scope (Future Releases)

❌ Voice chat / VoIP
❌ Native iOS/Android apps (separate roadmap)
❌ Wearable integration
❌ AI convoy optimization
❌ Offline maps (full offline mode)
❌ Payment / premium features
❌ Multi-language support (English only at launch)

---

## 5. Functional Requirements

### 5.1 Authentication Module

| ID | Requirement | Priority |
|---|---|---|
| FR-AUTH-01 | User can register with name, email, password | P0 |
| FR-AUTH-02 | Password must meet complexity rules (min 8 chars, 1 number, 1 special) | P0 |
| FR-AUTH-03 | Email verification via magic link | P0 |
| FR-AUTH-04 | User can log in with email + password | P0 |
| FR-AUTH-05 | "Forgot password" flow with email reset | P0 |
| FR-AUTH-06 | Persistent session via JWT refresh tokens (30 days) | P0 |
| FR-AUTH-07 | Google OAuth login | P1 |
| FR-AUTH-08 | Logout from all devices | P1 |

### 5.2 Dashboard / Home Module

| ID | Requirement | Priority |
|---|---|---|
| FR-HOME-01 | Display personalized greeting with user's name | P0 |
| FR-HOME-02 | Show user's active/recent groups with member avatars | P0 |
| FR-HOME-03 | Live indicator for groups currently in session | P0 |
| FR-HOME-04 | "Create Session" and "Join Session" primary actions | P0 |
| FR-HOME-05 | Quick actions: Share Location, My Rides, Settings | P1 |
| FR-HOME-06 | Notification bell with unread count | P0 |

### 5.3 Ride Session Module

| ID | Requirement | Priority |
|---|---|---|
| FR-SESS-01 | Create session with name, destination, type (Casual/Adventure/Touring), max members, duration | P0 |
| FR-SESS-02 | System generates unique 6-character session code | P0 |
| FR-SESS-03 | System generates shareable invite URL | P0 |
| FR-SESS-04 | System generates QR code for joining | P0 |
| FR-SESS-05 | Creator is auto-assigned as Leader | P0 |
| FR-SESS-06 | Join via code OR invite link | P0 |
| FR-SESS-07 | Max 50 members per session | P0 |
| FR-SESS-08 | Leader can remove members | P1 |
| FR-SESS-09 | Leader can transfer leadership | P2 |
| FR-SESS-10 | Members can leave session anytime | P0 |

### 5.4 Real-Time Location Module

| ID | Requirement | Priority |
|---|---|---|
| FR-LOC-01 | Request browser Geolocation permission on session entry | P0 |
| FR-LOC-02 | Send GPS updates every 3 seconds (default) | P0 |
| FR-LOC-03 | Adaptive sampling: slow rate when stationary | P1 |
| FR-LOC-04 | Display each rider as marker on shared map | P0 |
| FR-LOC-05 | Show rider initials/avatar on marker | P0 |
| FR-LOC-06 | Markers update smoothly with interpolation | P0 |
| FR-LOC-07 | Display connection status (Online/Offline/Reconnecting) per rider | P0 |
| FR-LOC-08 | Handle GPS permission denial gracefully with clear messaging | P0 |
| FR-LOC-09 | Pause location sharing when tab is hidden (battery save) | P1 |

### 5.5 Map & Navigation Module

| ID | Requirement | Priority |
|---|---|---|
| FR-MAP-01 | Display interactive map (Mapbox/Leaflet) | P0 |
| FR-MAP-02 | Leader can set destination via search or map click | P0 |
| FR-MAP-03 | Destination broadcast to all members | P0 |
| FR-MAP-04 | Each rider sees route from their location → destination | P0 |
| FR-MAP-05 | Leader's route shown as reference (dotted line) | P1 |
| FR-MAP-06 | Display ETA, distance remaining, current speed | P0 |
| FR-MAP-07 | Tap any rider marker to view details / follow | P0 |
| FR-MAP-08 | "Lock onto rider" mode (camera follows) | P1 |
| FR-MAP-09 | Recenter button to return to own location | P0 |
| FR-MAP-10 | Voice-guided navigation toggle (Web Speech API) | P2 |
| FR-MAP-11 | Bottom card showing ETA, distance, battery% | P0 |

### 5.6 Group Chat Module

| ID | Requirement | Priority |
|---|---|---|
| FR-CHAT-01 | Real-time text messaging within session | P0 |
| FR-CHAT-02 | Message timestamp and sender name | P0 |
| FR-CHAT-03 | "Typing..." indicator | P1 |
| FR-CHAT-04 | Message read receipts | P2 |
| FR-CHAT-05 | Persistent chat history during session | P0 |
| FR-CHAT-06 | Unread message badge on chat icon | P0 |
| FR-CHAT-07 | Emoji support | P1 |

### 5.7 Alert System Module

| ID | Requirement | Priority |
|---|---|---|
| FR-ALRT-01 | Any rider can broadcast alerts (Hazard, Breakdown, Stop) | P0 |
| FR-ALRT-02 | Alert includes sender, type, location, optional message | P0 |
| FR-ALRT-03 | All riders receive browser notification + in-app toast | P0 |
| FR-ALRT-04 | Sound alert (with mute option) | P0 |
| FR-ALRT-05 | Alert marker pinned on map at alert location | P0 |
| FR-ALRT-06 | Alert history panel | P1 |
| FR-ALRT-07 | Alerts auto-dismiss after 10 minutes | P1 |

### 5.8 Session Lifecycle Module

| ID | Requirement | Priority |
|---|---|---|
| FR-LIFE-01 | Max session duration: 7 hours | P0 |
| FR-LIFE-02 | Warning banner at 6 hours | P0 |
| FR-LIFE-03 | Countdown timer at 6.5 hours | P0 |
| FR-LIFE-04 | Auto-pause at 7 hours | P0 |
| FR-LIFE-05 | Leader can extend ride (1-hour increments, max 12 hours) | P1 |
| FR-LIFE-06 | Leader can end ride manually | P0 |
| FR-LIFE-07 | All location sharing stops on session end | P0 |
| FR-LIFE-08 | Trip summary auto-generated on session end | P0 |

### 5.9 Trip Summary & History Module

| ID | Requirement | Priority |
|---|---|---|
| FR-HIST-01 | Display completed rides list with date, distance, duration | P0 |
| FR-HIST-02 | Per-ride summary: total distance, time, avg speed, members | P0 |
| FR-HIST-03 | Route overview map with start/end pins | P0 |
| FR-HIST-04 | Group performance metrics (sync score, stops) | P1 |
| FR-HIST-05 | AI Insights (auto-generated highlights) | P2 |
| FR-HIST-06 | Share trip summary via link | P1 |
| FR-HIST-07 | Export trip data as PDF/CSV | P2 |

### 5.10 Profile & Settings Module

| ID | Requirement | Priority |
|---|---|---|
| FR-PROF-01 | View/edit profile (name, photo, phone) | P0 |
| FR-PROF-02 | Display stats: total rides, distance, sync score | P1 |
| FR-PROF-03 | Change password | P0 |
| FR-PROF-04 | Unit preferences (km/h vs mph) | P0 |
| FR-PROF-05 | Map style preference (light/dark/satellite) | P1 |
| FR-PROF-06 | Notification preferences | P0 |
| FR-PROF-07 | Voice guide language selection | P2 |
| FR-PROF-08 | Privacy policy & About pages | P0 |

---

## 6. Non-Functional Requirements

### 6.1 Performance

| Requirement | Target |
|---|---|
| Initial page load (LCP) | < 2.5s on 4G |
| Time to Interactive (TTI) | < 3.5s |
| Location update latency (end-to-end) | < 2s (P95) |
| Map render at 60 FPS | All modern browsers |
| WebSocket reconnection time | < 5s |
| API response time (P95) | < 300ms |

### 6.2 Scalability

- Support 10,000 concurrent users at launch
- Horizontal scaling for WebSocket layer via Redis adapter
- Database read replicas for analytics queries
- CDN for static assets (Cloudflare/Vercel Edge)

### 6.3 Security

- HTTPS-only (TLS 1.3)
- JWT with 15-min access tokens, 30-day refresh tokens
- Password hashing with bcrypt (cost factor 12)
- Rate limiting on auth endpoints (5 attempts / 15 min)
- CORS strict policy
- Input sanitization on all user content
- XSS protection via Content Security Policy
- SQL injection prevention via parameterized queries
- Session invalidation on password change

### 6.4 Privacy & Compliance

- GDPR-compliant data handling
- User can export all personal data
- User can delete account (with data purge in 30 days)
- Location data retained only during active session + 90 days for history
- Explicit consent for location sharing
- Privacy policy clearly available

### 6.5 Browser Compatibility

| Browser | Min Version |
|---|---|
| Chrome | 100+ |
| Safari | 15+ |
| Firefox | 100+ |
| Edge | 100+ |
| Mobile Safari (iOS) | 15+ |
| Chrome Mobile (Android) | 100+ |

### 6.6 Accessibility

- WCAG 2.1 AA compliance
- Keyboard navigation for all interactive elements
- ARIA labels on all icons
- Color contrast ratio ≥ 4.5:1
- Screen reader support
- Focus indicators visible

### 6.7 Reliability

- 99.5% uptime SLA
- Automated daily backups
- Disaster recovery RTO: 4 hours
- RPO: 1 hour

---

## 7. Technical Architecture

### 7.1 High-Level Architecture

```
┌────────────────────────────────────────────────────┐
│        CLIENT (Browser — React + Next.js)          │
│  ─ Map Layer (Mapbox GL JS)                        │
│  ─ Geolocation API                                 │
│  ─ Socket.IO Client                                │
│  ─ PWA Service Worker                              │
└──────────────────┬─────────────────────────────────┘
                   │ HTTPS / WSS
       ┌───────────┴────────────┐
       │                        │
   REST API                 WebSocket
       │                        │
┌──────▼──────────┐     ┌──────▼──────────┐
│   Next.js API   │     │   Socket.IO     │
│   (Fastify)     │     │   Server        │
└──────┬──────────┘     └──────┬──────────┘
       │                        │
       └────────────┬───────────┘
                    │
       ┌────────────▼───────────┐
       │  Redis (Upstash)       │ ← Location streams, presence
       │  Pub/Sub + GEO commands│
       └────────────┬───────────┘
                    │
       ┌────────────▼───────────┐
       │ Postgres (Supabase)    │ ← Users, sessions, history
       │ + PostGIS extension    │
       └────────────────────────┘
```

### 7.2 Technology Stack

#### Frontend
| Layer | Choice |
|---|---|
| Framework | **Next.js 14+ (App Router)** with React 18 |
| Language | TypeScript |
| Styling | Tailwind CSS + shadcn/ui components |
| State | Zustand + React Query (TanStack) |
| Maps | Mapbox GL JS |
| Real-Time | Socket.IO Client |
| Forms | React Hook Form + Zod |
| Notifications | Web Notifications API + Sonner |
| PWA | next-pwa |
| Charts | Recharts (for stats) |

#### Backend
| Layer | Choice |
|---|---|
| Runtime | Node.js 20 + TypeScript |
| Framework | Fastify (REST) + Socket.IO (real-time) |
| Auth | Supabase Auth with JWT |
| Database | Supabase (Postgres + PostGIS) |
| Cache | Redis (Upstash) |
| Queue | BullMQ (for session lifecycle jobs) |
| File Storage | Supabase Storage |

#### Infrastructure
| Layer | Choice |
|---|---|
| Frontend Hosting | Vercel |
| Backend Hosting | Fly.io / Railway |
| Database | Supabase Cloud |
| Cache | Upstash Redis |
| Maps | Mapbox |
| Email | Resend |
| Monitoring | Sentry + Grafana Cloud |
| Analytics | PostHog |
| CI/CD | GitHub Actions |

### 7.3 Data Models (Core Entities)

```typescript
User {
  id: uuid
  email: string (unique)
  name: string
  avatar_url: string?
  phone: string?
  created_at: timestamp
  preferences: jsonb
}

RideSession {
  id: uuid
  code: string (unique, 6-char)
  name: string
  leader_id: uuid (FK User)
  type: enum (casual, adventure, touring)
  destination: { lat, lng, address }
  max_members: int
  duration_hours: int
  status: enum (active, paused, ended)
  started_at: timestamp
  ended_at: timestamp?
}

SessionMember {
  session_id: uuid (FK)
  user_id: uuid (FK)
  role: enum (leader, member)
  joined_at: timestamp
  left_at: timestamp?
}

LocationPing {
  session_id: uuid
  user_id: uuid
  lat: float
  lng: float
  speed: float
  heading: float
  timestamp: timestamp
  -- Stored in Redis for live; sampled to Postgres every 30s
}

Alert {
  id: uuid
  session_id: uuid (FK)
  sender_id: uuid (FK)
  type: enum (hazard, breakdown, stop)
  location: { lat, lng }
  message: string?
  created_at: timestamp
}

ChatMessage {
  id: uuid
  session_id: uuid (FK)
  user_id: uuid (FK)
  content: text
  created_at: timestamp
}
```

### 7.4 API Endpoints (REST — Selected)

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/auth/register` | Create account |
| POST | `/api/auth/login` | Login |
| POST | `/api/auth/refresh` | Refresh token |
| GET | `/api/users/me` | Current user profile |
| PATCH | `/api/users/me` | Update profile |
| POST | `/api/sessions` | Create ride session |
| GET | `/api/sessions/:code` | Get session by code |
| POST | `/api/sessions/:id/join` | Join session |
| POST | `/api/sessions/:id/leave` | Leave session |
| POST | `/api/sessions/:id/end` | End session (leader) |
| POST | `/api/sessions/:id/destination` | Set destination |
| POST | `/api/sessions/:id/alerts` | Send alert |
| GET | `/api/sessions/:id/messages` | Get chat history |
| GET | `/api/rides/history` | User's past rides |
| GET | `/api/rides/:id/summary` | Trip summary |

### 7.5 WebSocket Events

**Client → Server**
- `session:join` — Join a session room
- `session:leave` — Leave a session room
- `location:update` — Send GPS update
- `chat:message` — Send chat message
- `alert:broadcast` — Broadcast alert

**Server → Client**
- `member:joined` — New member joined
- `member:left` — Member left
- `location:broadcast` — Other rider's location update
- `chat:message` — New chat message
- `alert:received` — New alert
- `destination:updated` — Leader set destination
- `session:warning` — 6-hour warning
- `session:ended` — Session terminated

---

## 8. Design System

### 8.1 Visual Identity (Based on Uploaded UI)

| Token | Value |
|---|---|
| Primary Green | `#0F4C35` |
| Accent Green | `#2E7D32` |
| Live Green | `#22C55E` |
| Alert Red | `#E53935` |
| Warning Amber | `#FB8C00` |
| Background | `#F8F9FA` |
| Surface | `#FFFFFF` |
| Text Primary | `#1A1A1A` |
| Text Secondary | `#6B7280` |
| Border | `#E5E7EB` |

### 8.2 Typography

- **Headings:** Inter, weights 600–700
- **Body:** Inter, weights 400–500
- **Numeric/HUD:** Inter (tabular nums) or JetBrains Mono

### 8.3 Spacing & Radii

- Base unit: 4px
- Card radius: 16px
- Button radius: 12px
- Input radius: 10px
- Spacing scale: 4, 8, 12, 16, 24, 32, 48, 64px

### 8.4 Component Library

Built on **shadcn/ui** + custom Co-Rider components:
- `RiderMarker` — Map pin with avatar and status dot
- `LiveBadge` — Pulsing green "Live" indicator
- `RideCard` — Group ride summary card
- `AlertToast` — Hazard/Breakdown/Stop notifications
- `SessionTimer` — 7-hour countdown UI
- `BottomSheet` — ETA/distance card on map

---

## 9. User Flows (Critical Paths)

### 9.1 First-Time User → First Ride
```
Landing Page → Sign Up → Email Verify → Dashboard
→ Create Session → Set Destination → Share Code
→ Wait for Members → Start Ride → Map View
```

### 9.2 Joining a Ride
```
Receive Invite Link → Open in Browser → Sign In/Up
→ Auto-join Session → Grant Location Permission
→ See Map with Other Riders → Receive Destination → Ride
```

### 9.3 Sending an Alert
```
During Ride → Tap Alert Button → Select Type (Hazard/Breakdown/Stop)
→ Confirm → All Members Receive Notification + Map Pin
```

### 9.4 Ending a Ride
```
Leader Taps End → Confirmation Dialog → Session Ends
→ All Members See "Ride Ended" Screen → Auto-redirect to Trip Summary
→ View Stats and Insights → Back to Dashboard
```

---

## 10. Page Inventory

| # | Route | Page | Notes |
|---|---|---|---|
| 1 | `/` | Landing/Marketing | Hero, features, CTA |
| 2 | `/login` | Login | Email + password |
| 3 | `/register` | Sign Up | Name, email, password |
| 4 | `/forgot-password` | Password Reset | Email link flow |
| 5 | `/dashboard` | Home Dashboard | Groups, quick actions |
| 6 | `/groups` | Groups List | All user's groups |
| 7 | `/groups/:id` | Group Detail | Members, history |
| 8 | `/session/create` | Create Session | Form |
| 9 | `/session/join` | Join Session | Code input |
| 10 | `/session/:code` | Live Ride Map | Core experience |
| 11 | `/session/:code/chat` | Group Chat | Sidebar/modal on desktop |
| 12 | `/session/:code/summary` | Trip Summary | Post-ride |
| 13 | `/rides` | My Rides History | Past sessions |
| 14 | `/alerts` | Alerts | Global alerts feed |
| 15 | `/profile` | Profile | User info |
| 16 | `/settings` | Settings | Preferences |
| 17 | `/about` | About Co-Rider | Static |
| 18 | `/privacy` | Privacy Policy | Static |

---

## 11. Edge Cases & Error Handling

| Scenario | Handling |
|---|---|
| GPS permission denied | Modal explaining need; allow view-only mode |
| User goes offline | Show "Reconnecting" banner; queue updates |
| Browser tab closed | Mark user as "away"; auto-leave after 5 min |
| Multiple tabs open | Lock to single active tab via BroadcastChannel |
| Session expires mid-ride | Auto-pause + leader extension prompt |
| Leader disconnects | Auto-elect next member as leader after 2 min |
| Battery critical | Reduce GPS frequency to 10s |
| Server downtime | Show maintenance page with status link |

---

## 12. Analytics & Tracking

Events to track (via PostHog):
- `user_signed_up`
- `session_created`
- `session_joined`
- `location_shared`
- `destination_set`
- `alert_sent`
- `chat_message_sent`
- `session_ended`
- `trip_summary_viewed`

---

## 13. Release Plan

### Phase 1 — MVP (Weeks 1–10)
- Auth, Dashboard, Session Create/Join
- Live Map with real-time location
- Basic destination navigation
- Session lifecycle (7h cap)

### Phase 2 — Engagement (Weeks 11–14)
- Group chat
- Alert system
- Trip summary
- Ride history

### Phase 3 — Polish (Weeks 15–18)
- PWA support
- Voice guide
- AI Insights
- Performance optimization

### Phase 4 — Scale (Weeks 19+)
- Google OAuth
- Multi-language
- Advanced analytics
- Native app preparation

---

## 14. Risks & Mitigation

| Risk | Impact | Mitigation |
|---|---|---|
| Browser Geolocation accuracy varies | High | Show accuracy radius; fallback messaging |
| Mobile browsers throttle background tabs | High | Use Page Visibility API + Wake Lock API |
| Mapbox costs scale with usage | Medium | Aggressive tile caching; consider OSM fallback |
| WebSocket scaling complexity | High | Redis pub/sub adapter from day 1 |
| Privacy concerns over location | High | Clear consent UI; session-only retention |
| Battery drain on mobile browsers | Medium | Adaptive GPS sampling; user controls |

---

## 15. Open Questions

1. Should we support **anonymous/guest mode** for one-time joiners?
2. Do we allow **multiple simultaneous sessions** per user, or one at a time?
3. Will the **landing page** be marketing-focused or app-focused?
4. What's the **monetization strategy** (free tier, premium features)?
5. Should **historical routes** be visible to all members or just the rider?

---

## 16. Appendices

### A. Glossary
- **Session/Room:** A live shared ride environment with multiple riders
- **Leader:** The session creator with elevated permissions
- **Convoy:** A group of riders traveling together
- **Sync Score:** Metric measuring how well group stayed together
- **Ping:** A single GPS update event

### B. References
- Co-Rider Mobile App PRD (parent document)
- Mapbox GL JS Documentation
- Socket.IO Best Practices Guide
- WCAG 2.1 AA Specification

---

**Document End**

---