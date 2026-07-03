import type { FastifyPluginAsync } from "fastify";
import jwt from "jsonwebtoken";
import { v4 as uuid } from "uuid";

const JWT_SECRET = process.env.JWT_SECRET || "corider-dev-secret-key";

// In-memory user store for MVP — keyed by email
const users = new Map<string, {
  id: string;
  name: string;
  email: string;
  phone?: string;
  password: string;
}>();

export const authRoutes: FastifyPluginAsync = async (app) => {
  // Register
  app.post("/register", async (req, reply) => {
    const { name, email, phone, password } = req.body as {
      name: string;
      email: string;
      phone?: string;
      password: string;
    };

    if (!email && !phone) {
      return reply.status(400).send({ message: "Email or phone number is required" });
    }

    const key = email || `${phone}@phone.corider`;

    if (users.has(key)) {
      return reply.status(400).send({ message: "User already exists. Please log in instead." });
    }

    const user = { id: uuid(), name, email: key, phone, password };
    users.set(key, user);

    const token = jwt.sign({ userId: user.id, email: key }, JWT_SECRET, { expiresIn: "30d" });

    return {
      user: { id: user.id, name: user.name, email: user.email, phone: user.phone },
      token,
    };
  });

  // Login
  app.post("/login", async (req, reply) => {
    const { email, phone, password } = req.body as {
      email?: string;
      phone?: string;
      password: string;
    };

    const key = email || `${phone}@phone.corider`;

    if (!key) {
      return reply.status(400).send({ message: "Email or phone number is required" });
    }

    const user = users.get(key);

    if (!user) {
      // MVP: auto-create user on first login for easy testing
      const nameFromKey = key.includes("@phone.corider")
        ? `Rider ${phone?.slice(-4) || "New"}`
        : key.split("@")[0];
      const newUser = {
        id: uuid(),
        name: nameFromKey,
        email: key,
        phone,
        password,
      };
      users.set(key, newUser);
      const token = jwt.sign({ userId: newUser.id, email: key }, JWT_SECRET, { expiresIn: "30d" });
      return {
        user: { id: newUser.id, name: newUser.name, email: key, phone },
        token,
      };
    }

    if (user.password !== password) {
      return reply.status(401).send({ message: "Invalid password" });
    }

    const token = jwt.sign({ userId: user.id, email: key }, JWT_SECRET, { expiresIn: "30d" });
    return {
      user: { id: user.id, name: user.name, email: user.email, phone: user.phone },
      token,
    };
  });

  // Get current user
  app.get("/me", async (req, reply) => {
    const auth = req.headers.authorization;
    if (!auth) return reply.status(401).send({ message: "Unauthorized" });

    try {
      const decoded = jwt.verify(auth.replace("Bearer ", ""), JWT_SECRET) as {
        userId: string;
        email: string;
      };
      const user = [...users.values()].find((u) => u.id === decoded.userId);
      if (!user) return reply.status(404).send({ message: "User not found" });
      return {
        user: { id: user.id, name: user.name, email: user.email, phone: user.phone },
      };
    } catch {
      return reply.status(401).send({ message: "Invalid token" });
    }
  });
};
