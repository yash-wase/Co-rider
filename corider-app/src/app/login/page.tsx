"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui";
import { Input } from "@/components/ui";
import { Mail, Lock, LogIn, Phone } from "lucide-react";

const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000/api";

export default function LoginPage() {
  const router = useRouter();
  const [loginMethod, setLoginMethod] = useState<"email" | "phone">("email");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");

    const identifier = loginMethod === "email" ? email : phone;

    try {
      const res = await fetch(`${API_BASE}/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: loginMethod === "email" ? email : `${phone}@phone.corider`,
          phone: loginMethod === "phone" ? phone : undefined,
          password,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.message || "Login failed. Please try again.");
        return;
      }

      // Store user and token
      localStorage.setItem("cr_token", data.token);
      localStorage.setItem("cr_user", JSON.stringify(data.user));
      router.push("/dashboard");
    } catch {
      // Fallback: offline demo mode
      const demoUser = {
        id: "user-" + Date.now(),
        name: identifier.split("@")[0] || identifier,
        email: loginMethod === "email" ? email : `${phone}@phone.corider`,
        phone: loginMethod === "phone" ? phone : undefined,
        createdAt: new Date().toISOString(),
        preferences: {
          units: "km" as const,
          mapStyle: "light" as const,
          voiceGuide: "English (India)",
          notifications: "all" as const,
        },
      };
      localStorage.setItem("cr_token", "offline-" + Date.now());
      localStorage.setItem("cr_user", JSON.stringify(demoUser));
      router.push("/dashboard");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-[100dvh] flex flex-col items-center justify-center px-4 bg-background">
      <div className="w-full max-w-sm space-y-8">
        {/* Logo */}
        <div className="text-center space-y-2">
          <h1 className="text-3xl font-bold text-primary">Co-Rider</h1>
          <p className="text-on-surface-variant">
            Sign in to synchronize your ride
          </p>
        </div>

        {/* Login method toggle */}
        <div className="flex bg-surface-container rounded-xl p-1">
          <button
            type="button"
            onClick={() => setLoginMethod("email")}
            className={`flex-1 py-2.5 rounded-lg text-sm font-semibold transition-all ${
              loginMethod === "email"
                ? "bg-primary text-on-primary shadow-sm"
                : "text-on-surface-variant hover:text-primary"
            }`}
          >
            Email
          </button>
          <button
            type="button"
            onClick={() => setLoginMethod("phone")}
            className={`flex-1 py-2.5 rounded-lg text-sm font-semibold transition-all ${
              loginMethod === "phone"
                ? "bg-primary text-on-primary shadow-sm"
                : "text-on-surface-variant hover:text-primary"
            }`}
          >
            Phone Number
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleLogin} className="space-y-4">
          {loginMethod === "email" ? (
            <Input
              label="Email"
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              icon={<Mail size={18} />}
              required
            />
          ) : (
            <Input
              label="Phone Number"
              type="tel"
              placeholder="+91 98765 43210"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              icon={<Phone size={18} />}
              required
            />
          )}
          <Input
            label="Password"
            type="password"
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            icon={<Lock size={18} />}
            required
          />

          {error && (
            <p className="text-sm text-alert-red text-center">{error}</p>
          )}

          <Button
            type="submit"
            fullWidth
            disabled={loading}
            leftIcon={<LogIn size={18} />}
          >
            {loading ? "Signing in..." : "Sign In"}
          </Button>
        </form>

        <div className="text-center space-y-3">
          <Link
            href="/forgot-password"
            className="text-sm text-secondary hover:underline"
          >
            Forgot Password?
          </Link>
          <p className="text-sm text-on-surface-variant">
            Don&apos;t have an account?{" "}
            <Link
              href="/register"
              className="text-secondary font-semibold hover:underline"
            >
              Sign Up
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
