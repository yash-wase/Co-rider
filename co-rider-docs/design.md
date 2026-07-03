# Co-Rider — Design System & Frontend Architecture Guide

## 1. Product Overview

Co-Rider is a web-first real-time convoy coordination platform focused on synchronized group mobility for:

* bike riding groups
* touring convoys
* road trips
* coordinated travel teams

The platform enables multiple riders to:

* create shared ride sessions
* share live location in real time
* navigate toward a common destination
* monitor group movement
* broadcast safety alerts
* maintain convoy synchronization

The application is:

* mobile-first
* map-centric
* realtime-driven
* responsive across all devices
* optimized for outdoor readability
* designed for production scalability

---

# 2. Design Philosophy

## Core UX Principles

### 2.1 Map-First Experience

The Live Ride Map is the heart of the platform.
Every major workflow eventually converges into the active ride map.

The UI should:

* prioritize map visibility
* avoid clutter
* keep controls floating and lightweight
* maximize rider awareness
* support quick one-handed interactions

---

### 2.2 Mobile-First Interaction

The primary target device is a smartphone.

The application must be optimized first for:

* 360x800
* 390x844
* 412x915

Desktop layouts should adapt from mobile patterns rather than designing desktop-first.

---

### 2.3 Outdoor Readability

UI must remain readable:

* in sunlight
* during motion
* while mounted on bike holders

Design decisions:

* high contrast text
* large tap targets
* minimal text density
* bold navigation indicators
* strong spacing hierarchy

---

### 2.4 Minimal Cognitive Load

The interface should feel calm and operational.

Avoid:

* excessive animations
* information overload
* crowded dashboards
* overly decorative effects

The product should feel:

* modern
* lightweight
* safe
* responsive
* focused

---

# 3. Responsive Layout System

## 3.1 Breakpoints

| Device          | Width        |
| --------------- | ------------ |
| Small Mobile    | 320px–360px  |
| Standard Mobile | 360px–430px  |
| Tablet          | 768px–1024px |
| Desktop         | 1280px+      |

---

## 3.2 Layout Behavior

### Mobile

* single-column layouts
* sticky bottom navigation
* floating controls
* bottom sheets
* full-width cards
* collapsible panels

### Tablet

* wider map region
* two-column support panels
* expanded bottom sheets

### Desktop

* sidebar navigation
* persistent chat panel
* wider ride monitoring widgets
* multi-panel dashboard layouts

---

## 3.3 Dynamic Height Handling

Use:

* 100dvh instead of 100vh
* safe-area insets
* scroll locking for map pages

Important for:

* mobile browser address bar behavior
* iOS Safari viewport resizing

---

## 3.4 Navigation System

### Mobile Navigation

Sticky bottom navigation:

* Home
* Map
* Groups
* Profile

Height:

* 72px minimum

---

### Desktop Navigation

Left sidebar navigation:

* fixed width
* collapsible
* icon + label layout

---

# 4. Color System

| Token          | HEX     |
| -------------- | ------- |
| Primary Green  | #0F4C35 |
| Accent Green   | #2E7D32 |
| Live Green     | #22C55E |
| Background     | #F8F9FA |
| Surface        | #FFFFFF |
| Border         | #E5E7EB |
| Text Primary   | #1A1A1A |
| Text Secondary | #6B7280 |
| Alert Red      | #E53935 |
| Warning Amber  | #FB8C00 |

---

# 5. Typography System

## Font Family

Primary:

* Inter

Fallback:

* system-ui
* sans-serif

---

## Typography Hierarchy

| Type    | Size | Weight |
| ------- | ---- | ------ |
| Hero    | 36px | 700    |
| H1      | 30px | 700    |
| H2      | 24px | 600    |
| H3      | 20px | 600    |
| Body    | 16px | 400    |
| Small   | 14px | 400    |
| Caption | 12px | 500    |

---

# 6. Spacing & Radius System

## Spacing Scale

4px
8px
12px
16px
24px
32px
48px
64px

---

## Border Radius

| Component        | Radius |
| ---------------- | ------ |
| Cards            | 16px   |
| Buttons          | 12px   |
| Inputs           | 12px   |
| Bottom Sheets    | 24px   |
| Floating Buttons | 999px  |

---

# 7. Component System

## 7.1 Buttons

### Primary Button

* dark green background
* white text
* 48px minimum height
* rounded 12px

### Secondary Button

* white background
* green border
* green text

### Backend Dependency

Optional.
Only triggers actions/API calls.

---

## 7.2 Ride Cards

Used in:

* dashboard
* ride history
* groups

Contains:

* ride name
* member avatars
* live badge
* CTA button

### Backend Calls

GET /api/sessions

---

## 7.3 Live Badge

Green pulsing indicator.

States:

* Live
* Offline
* Reconnecting

### Backend Dependency

Realtime socket connection state.

---

## 7.4 Rider Markers

Custom circular rider markers.

Contains:

* rider avatar/initial
* status ring
* movement heading indicator

### Backend Dependency

Socket.IO realtime GPS stream.

Socket Event:
location:broadcast

---

## 7.5 Bottom Sheets

Used for:

* ride stats
* rider details
* alerts
* ETA info

Behavior:

* draggable
* snap points
* mobile-first

---

## 7.6 Alerts

Alert Types:

* Hazard
* Breakdown
* Stop

Visuals:

* red/orange cards
* floating toast
* sound trigger
* vibration support

### Backend Dependency

Socket event:
alert:received

---

# 8. Page-by-Page Design

# 8.1 Landing Page

## Purpose

Marketing + onboarding entry point.

## Sections

* Hero
* Features
* Real-time ride showcase
* CTA buttons
* Screenshots
* Footer

## Responsive Behavior

Mobile:

* stacked sections
* centered CTA

Desktop:

* split hero layout

## Backend Dependency

None.

---

# 8.2 Login Page

## Components

* logo
* email input
* password input
* login button
* forgot password
* register redirect

## API Calls

POST /api/auth/login

---

# 8.3 Register Page

## Components

* name
* email
* password
* confirm password

## API Calls

POST /api/auth/register

---

# 8.4 Dashboard/Home

## Purpose

Primary control center.

## Sections

* greeting banner
* active groups
* quick actions
* create/join session
* ride history preview

## Backend Calls

GET /api/users/me
GET /api/sessions
GET /api/rides/history

---

# 8.5 Groups List

## Displays

* all user groups
* member count
* live state

## API Calls

GET /api/groups

---

# 8.6 Group Details

## Sections

* members
* previous rides
* current session status
* invite controls

## API Calls

GET /api/groups/:id

---

# 8.7 Create Session

## Inputs

* session name
* destination
* ride type
* max members
* duration

## API Calls

POST /api/sessions

---

# 8.8 Join Session

## Join Methods

* session code
* invite link
* QR code

## API Calls

POST /api/sessions/:id/join

---

# 8.9 Live Ride Map

## MOST IMPORTANT SCREEN

This screen acts as the realtime operational interface.

---

## Layout

### Top Navigation Banner

Contains:

* next turn
* route info
* voice navigation button

---

### Map Region

Contains:

* rider markers
* destination marker
* live routes
* temporary rider routes
* alert pins

---

### Floating Actions

Right side vertical controls:

* group members
* chat
* recenter
* alerts

---

### Bottom Ride Panel

Contains:

* ETA
* distance remaining
* battery
* route actions

---

## Realtime Dependencies

### Socket Events

Client Sends:

* location:update
* alert:broadcast
* session:join

Client Receives:

* location:broadcast
* alert:received
* member:joined
* member:left
* destination:updated

---

## API Dependencies

| Action          | Endpoint                           |
| --------------- | ---------------------------------- |
| Get session     | GET /api/sessions/:id              |
| Set destination | POST /api/sessions/:id/destination |
| End session     | POST /api/sessions/:id/end         |

---

## Map Rendering Rules

Only render:

* my route
* leader route
* rider markers

Avoid:

* constant rider-to-rider route rendering

---

## Responsive Behavior

Mobile:

* full-screen map
* floating overlays
* bottom sheets

Desktop:

* persistent side panels
* wider monitoring widgets

---

# 8.10 Group Chat

## Layout

* message list
* typing indicator
* bottom input bar

## Realtime

Socket Event:
chat:message

---

# 8.11 Alerts Page

## Displays

* active alerts
* previous alerts
* alert timestamps
* rider info

## Backend Calls

GET /api/alerts

---

# 8.12 Ride Summary

## Sections

* route overview
* total distance
* total time
* sync score
* ride insights

## Backend Calls

GET /api/rides/:id/summary

---

# 8.13 My Rides

## Displays

* ride history
* completed rides
* ride stats

## API Calls

GET /api/rides/history

---

# 8.14 Profile

## Sections

* avatar
* stats
* account info
* ride analytics

## API Calls

GET /api/users/me
PATCH /api/users/me

---

# 8.15 Settings

## Options

* map style
* notifications
* units
* privacy
* voice guidance

## API Calls

PATCH /api/users/preferences

---

# 9. Backend Integration Architecture

## REST Responsibilities

Used for:

* authentication
* sessions
* profile data
* ride history
* alerts history

---

## Socket Responsibilities

Used for:

* live GPS sync
* chat
* alerts
* rider presence
* realtime updates

---

# 10. State Management Strategy

## Global State

Use Zustand.

Stores:

* auth state
* active session
* socket state
* user profile
* ride state

---

## Realtime State

Socket data stored separately from REST cache.

Realtime state includes:

* rider locations
* live alerts
* session timers
* connection state

---

# 11. Loading & Error States

## Skeleton Loaders

Use skeleton cards for:

* groups
* ride history
* alerts

---

## Error States

Provide:

* retry button
* reconnect messaging
* offline indicators

---

# 12. Offline & Weak Network UX

## Behavior

On disconnect:

* preserve last state
* show reconnect banner
* keep map visible

On reconnect:

* auto-resync session

---

# 13. Motion & Animation Guidelines

## Principles

Animations should:

* feel smooth
* feel lightweight
* never distract riders

---

## Required Animations

* smooth rider movement
* map recenter transitions
* panel expansion
* live badge pulse
* alert flash
* bottom sheet drag

---

# 14. Accessibility & Riding Safety

## Requirements

* large touch targets
* one-handed operation
* high contrast
* glanceable navigation
* minimal typing while riding

Minimum touch target:
48x48px

---

# 15. Final Frontend Stack

| Layer      | Technology        |
| ---------- | ----------------- |
| Framework  | Next.js           |
| Language   | TypeScript        |
| Styling    | Tailwind CSS      |
| Components | shadcn/ui         |
| State      | Zustand           |
| Maps       | Leaflet           |
| Routing    | OpenRouteService  |
| Realtime   | Socket.IO         |
| Backend    | Node.js + Fastify |
| Database   | Supabase          |
| Hosting    | Vercel + Render   |

---

# 16. Engineering Principles

## Important Rules

### DO NOT

* store live GPS stream in database
* rerender entire map on every update
* constantly recompute routes
* overload UI with controls

---

### ALWAYS

* optimize for mobile first
* preserve realtime responsiveness
* prioritize map clarity
* minimize API usage
* keep interactions fast and glanceable

---

# 17. Final Product Direction

Co-Rider should ultimately feel like:

* a modern mobility operating system
* not a generic map application
* not a social app
* not just live location sharing

The core experience should communicate:

* synchronization
* movement
* awareness
* safety
* coordination
* realtime connectivity
