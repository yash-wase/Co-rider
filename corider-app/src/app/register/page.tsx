"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button, Input } from "@/components/ui";
import { Mail, Lock, User, UserPlus, Phone } from "lucide-react";

const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000/api";

export default function RegisterPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleRegister(e: React.FormEvent) {
    e.preventDefault();
    if (password !== confirm) {
      setError("Passwords do not match");
      return;
    }
    setLoading(true);
    setError("");

    try {
      const res = await fetch(`${API_BASE}/auth/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email: email || `${phone}@phone.corider`,
          phone: phone || undefined,
          password,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.message || "Registration failed.");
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
        name,
        email: email || `${phone}@phone.corider`,
        phone: phone || undefined,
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
        <div className="text-center space-y-2">
          <h1 className="text-3xl font-bold text-primary">Co-Rider</h1>
          <p className="text-on-surface-variant">
            Create your account to start riding
          </p>
        </div>

        <form onSubmit={handleRegister} className="space-y-4">
          <Input
            label="Full Name"
            placeholder="e.g. Yash Sharma"
            value={name}
            onChange={(e) => setName(e.target.value)}
            icon={<User size={18} />}
            required
          />
          <Input
            label="Email"
            type="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            icon={<Mail size={18} />}
          />
          <Input
            label="Phone Number (optional if email provided)"
            type="tel"
            placeholder="+91 98765 43210"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            icon={<Phone size={18} />}
          />
          <Input
            label="Password"
            type="password"
            placeholder="Min 8 characters"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            icon={<Lock size={18} />}
            required
            minLength={8}
          />
          <Input
            label="Confirm Password"
            type="password"
            placeholder="Re-enter password"
            value={confirm}
            onChange={(e) => setConfirm(e.target.value)}
            icon={<Lock size={18} />}
            required
          />

          {error && (
            <p className="text-sm text-alert-red text-center">{error}</p>
          )}

          {!email && !phone && (
            <p className="text-xs text-warning-amber text-center">
              Please provide either an email or a phone number
            </p>
          )}

          <Button
            type="submit"
            fullWidth
            disabled={loading || (!email && !phone)}
            leftIcon={<UserPlus size={18} />}
          >
            {loading ? "Creating account..." : "Create Account"}
          </Button>
        </form>

        <p className="text-sm text-on-surface-variant text-center">
          Already have an account?{" "}
          <Link
            href="/login"
            className="text-secondary font-semibold hover:underline"
          >
            Sign In
          </Link>
        </p>
      </div>
    </div>
  );
}
