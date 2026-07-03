import Fastify from "fastify";
import cors from "@fastify/cors";
import { Server as SocketServer } from "socket.io";
import { authRoutes } from "./routes/auth.js";
import { sessionRoutes } from "./routes/sessions.js";
import { rideRoutes } from "./routes/rides.js";
import { setupSocket } from "./socket/handler.js";

const PORT = parseInt(process.env.PORT || "4000");
const FRONTEND_URL = process.env.FRONTEND_URL || "http://localhost:3000";

async function main() {
  const app = Fastify({ logger: true });

  await app.register(cors, {
    origin: [FRONTEND_URL, "http://localhost:3000"],
    credentials: true,
  });

  // REST routes
  app.register(authRoutes, { prefix: "/api/auth" });
  app.register(sessionRoutes, { prefix: "/api/sessions" });
  app.register(rideRoutes, { prefix: "/api" });

  // Health
  app.get("/api/health", async () => ({ status: "ok", timestamp: Date.now() }));

  await app.listen({ port: PORT, host: "0.0.0.0" });

  // Socket.IO
  const io = new SocketServer(app.server, {
    cors: { origin: [FRONTEND_URL, "http://localhost:3000"], credentials: true },
    transports: ["websocket", "polling"],
  });

  setupSocket(io);

  console.log(`🚀 Co-Rider server running on port ${PORT}`);
}

main().catch(console.error);
