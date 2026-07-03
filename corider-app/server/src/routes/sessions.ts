import type { FastifyPluginAsync } from "fastify";
import { v4 as uuid } from "uuid";

// In-memory session store for MVP
export const sessions = new Map<string, {
  id: string;
  code: string;
  name: string;
  leaderId: string;
  type: string;
  destination: { lat: number; lng: number; address: string } | null;
  maxMembers: number;
  durationHours: number;
  status: string;
  startedAt: string;
  members: { userId: string; name: string; role: string; joinedAt: string }[];
}>();

function generateCode(): string {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let code = "";
  for (let i = 0; i < 6; i++) code += chars[Math.floor(Math.random() * chars.length)];
  return code;
}

export const sessionRoutes: FastifyPluginAsync = async (app) => {
  // Create session
  app.post("/", async (req) => {
    const body = req.body as { name: string; type: string; maxMembers: number; durationHours: number; destination?: { lat: number; lng: number; address: string } };
    const code = generateCode();
    const session = {
      id: uuid(),
      code,
      name: body.name || "New Ride",
      leaderId: "user-1", // MVP: hardcoded
      type: body.type || "casual",
      destination: body.destination || null,
      maxMembers: body.maxMembers || 10,
      durationHours: body.durationHours || 2,
      status: "active",
      startedAt: new Date().toISOString(),
      members: [{ userId: "user-1", name: "Yash Sharma", role: "leader", joinedAt: new Date().toISOString() }],
    };
    sessions.set(code, session);
    sessions.set(session.id, session);
    return { session };
  });

  // Get session
  app.get("/:code", async (req, reply) => {
    const { code } = req.params as { code: string };
    const session = sessions.get(code);
    if (!session) return reply.status(404).send({ message: "Session not found" });
    return { session };
  });

  // Join session
  app.post("/:id/join", async (req, reply) => {
    const { id } = req.params as { id: string };
    const session = sessions.get(id);
    if (!session) return reply.status(404).send({ message: "Session not found" });
    if (session.members.length >= session.maxMembers) {
      return reply.status(400).send({ message: "Session is full" });
    }
    const newMember = { userId: uuid(), name: "New Rider", role: "member", joinedAt: new Date().toISOString() };
    session.members.push(newMember);
    return { session };
  });

  // Leave session
  app.post("/:id/leave", async (req) => {
    const { id } = req.params as { id: string };
    const session = sessions.get(id);
    if (session) {
      session.members = session.members.filter((m) => m.userId !== "user-1");
    }
    return { ok: true };
  });

  // End session
  app.post("/:id/end", async (req) => {
    const { id } = req.params as { id: string };
    const session = sessions.get(id);
    if (session) session.status = "ended";
    return { ok: true };
  });

  // Set destination
  app.post("/:id/destination", async (req) => {
    const { id } = req.params as { id: string };
    const dest = req.body as { lat: number; lng: number; address: string };
    const session = sessions.get(id);
    if (session) session.destination = dest;
    return { ok: true };
  });
};
