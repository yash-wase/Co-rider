import { io, Socket } from "socket.io-client";
import { useSocketStore } from "@/stores/socket-store";
import { useMapStore } from "@/stores/map-store";
import { useSessionStore } from "@/stores/session-store";
import type { RiderLocation, ChatMessage, Alert, SessionMember, Destination } from "@/types";

const SOCKET_URL = process.env.NEXT_PUBLIC_SOCKET_URL || "http://localhost:4000";

let socket: Socket | null = null;

export function getSocket(): Socket {
  if (!socket) {
    socket = io(SOCKET_URL, {
      autoConnect: false,
      reconnection: true,
      reconnectionAttempts: 10,
      reconnectionDelay: 1000,
      reconnectionDelayMax: 5000,
      transports: ["websocket", "polling"],
    });

    // Connection lifecycle
    socket.on("connect", () => {
      useSocketStore.getState().setStatus("connected");
      useSocketStore.getState().setSocketId(socket!.id ?? null);
      useSocketStore.getState().resetReconnect();
    });

    socket.on("disconnect", () => {
      useSocketStore.getState().setStatus("disconnected");
    });

    socket.on("reconnect_attempt", () => {
      useSocketStore.getState().setStatus("reconnecting");
      useSocketStore.getState().incrementReconnect();
    });

    socket.on("connect_error", () => {
      useSocketStore.getState().setStatus("disconnected");
    });

    // Realtime events
    socket.on("location:broadcast", (data: RiderLocation) => {
      useMapStore.getState().updateRiderLocation(data);
    });

    socket.on("member:joined", (member: SessionMember) => {
      useSessionStore.getState().addMember(member);
    });

    socket.on("member:left", ({ userId }: { userId: string }) => {
      useSessionStore.getState().removeMember(userId);
      useMapStore.getState().removeRider(userId);
    });

    socket.on("destination:updated", (dest: Destination) => {
      useSessionStore.getState().updateDestination(dest);
    });

    socket.on("session:ended", () => {
      useSessionStore.getState().endSession();
    });
  }

  return socket;
}

export function connectSocket(token: string) {
  const s = getSocket();
  s.auth = { token };
  s.connect();
}

export function disconnectSocket() {
  if (socket) {
    socket.disconnect();
    socket = null;
  }
}

/* ── Emitters ── */
export function emitJoinSession(sessionId: string, userId: string) {
  getSocket().emit("session:join", { sessionId, userId });
}

export function emitLeaveSession(sessionId: string, userId: string) {
  getSocket().emit("session:leave", { sessionId, userId });
}

export function emitLocationUpdate(location: RiderLocation) {
  getSocket().emit("location:update", location);
}

export function emitChatMessage(sessionId: string, content: string) {
  getSocket().emit("chat:message", { sessionId, content });
}

export function emitAlertBroadcast(
  sessionId: string,
  type: string,
  message?: string
) {
  getSocket().emit("alert:broadcast", { sessionId, type, message });
}

/* ── Listeners ── */
export function onChatMessage(cb: (msg: ChatMessage) => void) {
  getSocket().on("chat:message:received", cb);
  return () => { getSocket().off("chat:message:received", cb); };
}

export function onAlertReceived(cb: (alert: Alert) => void) {
  getSocket().on("alert:received", cb);
  return () => { getSocket().off("alert:received", cb); };
}

export function onSessionWarning(
  cb: (data: { message: string; minutesLeft: number }) => void
) {
  getSocket().on("session:warning", cb);
  return () => { getSocket().off("session:warning", cb); };
}
