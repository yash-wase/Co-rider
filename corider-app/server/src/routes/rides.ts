import type { FastifyPluginAsync } from "fastify";

export const rideRoutes: FastifyPluginAsync = async (app) => {
  // Ride history
  app.get("/rides/history", async () => ({
    rides: [
      { id: "1", sessionName: "Weekend Ride", date: "2025-05-25T10:30:00Z", distance: 15.6, duration: 42, avgSpeed: 44, memberCount: 5, syncScore: 98, stops: 2, status: "completed" },
      { id: "2", sessionName: "Mountain Ride", date: "2025-05-18T08:15:00Z", distance: 32.4, duration: 72, avgSpeed: 38, memberCount: 8, syncScore: 92, stops: 4, status: "completed" },
      { id: "3", sessionName: "Sunset Ride", date: "2025-05-10T17:45:00Z", distance: 22.8, duration: 55, avgSpeed: 40, memberCount: 4, syncScore: 96, stops: 1, status: "completed" },
    ],
  }));

  // Ride summary
  app.get("/rides/:id/summary", async (req) => {
    const { id } = req.params as { id: string };
    return {
      summary: {
        id, sessionName: "Weekend Ride", date: "2025-05-25T10:30:00Z",
        distance: 15.6, duration: 42, avgSpeed: 44,
        memberCount: 5, syncScore: 98, stops: 2,
        insights: [
          "Great ride! Your group stayed well synchronized.",
          "Traffic prediction was accurate 87% of the time.",
          "You saved ~12% time with optimized routing.",
        ],
      },
    };
  });

  // Groups
  app.get("/groups", async () => ({
    groups: [
      { id: "1", name: "Weekend Ride", memberCount: 5, isLive: true },
      { id: "2", name: "Mountain Explorers", memberCount: 8, isLive: false },
      { id: "3", name: "City Sunday Riders", memberCount: 6, isLive: false },
    ],
  }));

  app.get("/groups/:id", async (req) => {
    const { id } = req.params as { id: string };
    return { group: { id, name: "Weekend Ride", memberCount: 5, isLive: true, members: [] } };
  });

  // Alerts
  app.get("/alerts", async () => ({
    alerts: [
      { id: "1", type: "hazard", senderName: "Rider 2", message: "Hazard 200m ahead", createdAt: new Date().toISOString() },
      { id: "2", type: "breakdown", senderName: "Rider 3", message: "Need assistance", createdAt: new Date(Date.now() - 120000).toISOString() },
    ],
  }));

  // User
  app.get("/users/me", async () => ({
    user: { id: "user-1", name: "Yash Sharma", email: "yash@gmail.com", phone: "+91 98765 43210" },
  }));
};
