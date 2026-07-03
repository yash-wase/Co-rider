import type { Server, Socket } from "socket.io";
import { computeAUOInterval } from "../lib/auo.js";

interface RiderState {
  userId: string;
  name: string;
  sessionId: string;
  lastLocation: { lat: number; lng: number; speed: number; heading: number; timestamp: number } | null;
  auo: { currentInterval: number; lastUpdate: number };
}

const riders = new Map<string, RiderState>();
const sessionRooms = new Map<string, Set<string>>(); // sessionId -> Set<socketId>

export function setupSocket(io: Server) {
  io.on("connection", (socket: Socket) => {
    console.log(`🔌 Client connected: ${socket.id}`);

    // ── Join Session ──
    socket.on("session:join", ({ sessionId, userId }: { sessionId: string; userId: string }) => {
      socket.join(sessionId);

      const rider: RiderState = {
        userId,
        name: `Rider ${userId.slice(-4)}`,
        sessionId,
        lastLocation: null,
        auo: { currentInterval: 3000, lastUpdate: Date.now() },
      };
      riders.set(socket.id, rider);

      // Track room membership
      if (!sessionRooms.has(sessionId)) sessionRooms.set(sessionId, new Set());
      sessionRooms.get(sessionId)!.add(socket.id);

      // Notify other riders
      socket.to(sessionId).emit("member:joined", {
        userId,
        name: rider.name,
        role: "member",
        joinedAt: new Date().toISOString(),
      });

      // Send current rider locations to the joining rider
      const roomMembers = sessionRooms.get(sessionId);
      if (roomMembers) {
        for (const sid of roomMembers) {
          const r = riders.get(sid);
          if (r && r.lastLocation && sid !== socket.id) {
            socket.emit("location:broadcast", {
              userId: r.userId,
              ...r.lastLocation,
            });
          }
        }
      }

      console.log(`👤 ${userId} joined session ${sessionId} (${roomMembers?.size || 0} riders)`);
    });

    // ── Location Update (with AUO gating) ──
    socket.on("location:update", (data: { userId: string; lat: number; lng: number; speed: number; heading: number; accuracy: number; timestamp: number }) => {
      const rider = riders.get(socket.id);
      if (!rider) return;

      const now = Date.now();
      const timeSinceLastUpdate = now - rider.auo.lastUpdate;

      // AUO: Compute dynamic interval based on speed and displacement
      const newInterval = computeAUOInterval(
        data.speed,
        rider.lastLocation
          ? Math.sqrt(
              Math.pow(data.lat - rider.lastLocation.lat, 2) +
              Math.pow(data.lng - rider.lastLocation.lng, 2)
            ) * 111000 // rough meters
          : 999,
        rider.auo.currentInterval
      );

      // Only broadcast if enough time has passed (AUO gating)
      if (timeSinceLastUpdate >= rider.auo.currentInterval) {
        // Broadcast to session room (NOT back to sender)
        socket.to(rider.sessionId).emit("location:broadcast", {
          userId: data.userId,
          lat: data.lat,
          lng: data.lng,
          speed: data.speed,
          heading: data.heading,
          accuracy: data.accuracy,
          timestamp: data.timestamp,
        });

        rider.lastLocation = { lat: data.lat, lng: data.lng, speed: data.speed, heading: data.heading, timestamp: data.timestamp };
        rider.auo.lastUpdate = now;
        rider.auo.currentInterval = newInterval;
      }
    });

    // ── Chat ──
    socket.on("chat:message", ({ sessionId, content }: { sessionId: string; content: string }) => {
      const rider = riders.get(socket.id);
      io.to(sessionId).emit("chat:message:received", {
        id: `msg-${Date.now()}`,
        sessionId,
        userId: rider?.userId || "unknown",
        userName: rider?.name || "Unknown",
        content,
        createdAt: new Date().toISOString(),
      });
    });

    // ── Alert ──
    socket.on("alert:broadcast", ({ sessionId, type, message }: { sessionId: string; type: string; message?: string }) => {
      const rider = riders.get(socket.id);
      io.to(sessionId).emit("alert:received", {
        id: `alert-${Date.now()}`,
        sessionId,
        senderId: rider?.userId || "unknown",
        senderName: rider?.name || "Unknown",
        type,
        location: rider?.lastLocation || { lat: 0, lng: 0 },
        message,
        createdAt: new Date().toISOString(),
      });
    });

    // ── Leave Session ──
    socket.on("session:leave", ({ sessionId, userId }: { sessionId: string; userId: string }) => {
      socket.leave(sessionId);
      riders.delete(socket.id);
      sessionRooms.get(sessionId)?.delete(socket.id);
      socket.to(sessionId).emit("member:left", { userId });
      console.log(`👋 ${userId} left session ${sessionId}`);
    });

    // ── Disconnect ──
    socket.on("disconnect", () => {
      const rider = riders.get(socket.id);
      if (rider) {
        socket.to(rider.sessionId).emit("member:left", { userId: rider.userId });
        sessionRooms.get(rider.sessionId)?.delete(socket.id);
        riders.delete(socket.id);
      }
      console.log(`❌ Client disconnected: ${socket.id}`);
    });
  });
}
