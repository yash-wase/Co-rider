/* ── User ── */
export interface User {
  id: string;
  name: string;
  email: string;
  phone?: string;
  avatarUrl?: string;
  createdAt: string;
  preferences: UserPreferences;
}

export interface UserPreferences {
  units: "km" | "mi";
  mapStyle: "light" | "dark" | "satellite";
  voiceGuide: string;
  notifications: "all" | "important" | "none";
}

/* ── Session / Ride ── */
export type SessionStatus = "active" | "paused" | "ended";
export type SessionType = "casual" | "adventure" | "touring";
export type UserRole = "leader" | "member";

export interface RideSession {
  id: string;
  code: string;
  name: string;
  leaderId: string;
  type: SessionType;
  destination: Destination | null;
  maxMembers: number;
  durationHours: number;
  status: SessionStatus;
  startedAt: string;
  endedAt?: string;
  members: SessionMember[];
}

export interface SessionMember {
  userId: string;
  name: string;
  avatarUrl?: string;
  role: UserRole;
  joinedAt: string;
  leftAt?: string;
}

export interface Destination {
  lat: number;
  lng: number;
  address: string;
}

/* ── Location ── */
export interface RiderLocation {
  userId: string;
  lat: number;
  lng: number;
  speed: number;
  heading: number;
  accuracy: number;
  timestamp: number;
}

/* ── Alert ── */
export type AlertType = "hazard" | "breakdown" | "stop";

export interface Alert {
  id: string;
  sessionId: string;
  senderId: string;
  senderName: string;
  type: AlertType;
  location: { lat: number; lng: number };
  message?: string;
  createdAt: string;
}

/* ── Chat ── */
export interface ChatMessage {
  id: string;
  sessionId: string;
  userId: string;
  userName: string;
  userAvatar?: string;
  content: string;
  createdAt: string;
}

/* ── Group ── */
export interface Group {
  id: string;
  name: string;
  memberCount: number;
  members: GroupMember[];
  isLive: boolean;
  activeSessionId?: string;
  lastRideDate?: string;
}

export interface GroupMember {
  userId: string;
  name: string;
  avatarUrl?: string;
  role: UserRole;
}

/* ── Ride History ── */
export interface RideHistory {
  id: string;
  sessionName: string;
  date: string;
  distance: number;
  duration: number;
  avgSpeed: number;
  memberCount: number;
  syncScore: number;
  stops: number;
  status: "completed" | "cancelled";
}

/* ── AUO (Adaptive Update Optimization) ── */
export interface AUOConfig {
  minInterval: number;   // ms, minimum update interval
  maxInterval: number;   // ms, maximum update interval
  currentInterval: number;
  speedThreshold: number;
  displacementThreshold: number;
}

/* ── Socket Events ── */
export interface SocketEvents {
  // Client -> Server
  "session:join": { sessionId: string; userId: string };
  "session:leave": { sessionId: string; userId: string };
  "location:update": RiderLocation;
  "chat:message": { sessionId: string; content: string };
  "alert:broadcast": { sessionId: string; type: AlertType; message?: string };
  // Server -> Client
  "member:joined": SessionMember;
  "member:left": { userId: string };
  "location:broadcast": RiderLocation;
  "chat:message:received": ChatMessage;
  "alert:received": Alert;
  "destination:updated": Destination;
  "session:warning": { message: string; minutesLeft: number };
  "session:ended": { sessionId: string };
}

/* ── Map ── */
export interface MapViewState {
  center: [number, number];
  zoom: number;
  followUserId: string | null;
  locked: boolean;
}

/* ── Connection ── */
export type ConnectionStatus = "connected" | "connecting" | "disconnected" | "reconnecting";
