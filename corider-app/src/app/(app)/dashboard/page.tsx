"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { getGreeting } from "@/lib/utils";
import { RideCard } from "@/components/ui";
import {
  MapPin,
  Mic,
  Clock,
  Settings,
  Plus,
  LogIn,
  TrendingUp,
} from "lucide-react";

const DEMO_GROUPS = [
  {
    name: "Morning Coastal Run",
    memberCount: 8,
    isLive: true,
    subtitle: "12.4 km left",
    members: [{ name: "Alice" }, { name: "Bob" }, { name: "Charlie" }, { name: "Dave" }, { name: "Eve" }],
  },
  {
    name: "Valley Canyon Loop",
    memberCount: 4,
    isLive: false,
    subtitle: "Sat, 09:00 AM",
    members: [{ name: "Frank" }, { name: "Grace" }],
  },
];

const QUICK_ACTIONS = [
  { icon: MapPin, label: "Share Location", color: "text-primary", bg: "bg-primary-container/10", href: "/ride" },
  { icon: Mic, label: "Voice Guide", color: "text-secondary", bg: "bg-secondary-container/20", href: "#" },
  { icon: Clock, label: "My Rides", color: "text-tertiary", bg: "bg-tertiary-fixed/20", href: "/rides" },
  { icon: Settings, label: "Settings", color: "text-on-surface-variant", bg: "bg-surface-container-highest", href: "/settings" },
];

export default function DashboardPage() {
  const router = useRouter();
  const greeting = getGreeting();
  const [userName, setUserName] = useState("Rider");

  useEffect(() => {
    try {
      const stored = localStorage.getItem("cr_user");
      if (stored) {
        const user = JSON.parse(stored);
        setUserName(user.name?.split(" ")[0] || "Rider");
      }
    } catch {}
  }, []);

  return (
    <div className="px-4 md:px-6 max-w-5xl mx-auto space-y-6 py-4">
      {/* ── Greeting ── */}
      <section className="flex items-center justify-between">
        <div className="space-y-1">
          <h2 className="text-2xl font-bold text-primary">
            {greeting}, {userName}!
          </h2>
          <p className="text-on-surface-variant">
            Your ride gear is ready for adventure.
          </p>
        </div>
      </section>

      {/* ── Your Groups (horizontal scroll) ── */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-primary">Your Groups</h3>
          <Link href="/groups" className="text-secondary font-semibold text-sm">
            See All
          </Link>
        </div>
        <div className="flex overflow-x-auto gap-4 pb-2 no-scrollbar -mx-4 px-4">
          {DEMO_GROUPS.map((group, i) => (
            <RideCard
              key={i}
              {...group}
              onAction={() => router.push("/ride")}
            />
          ))}
        </div>
      </section>

      {/* ── Create / Join Session ── */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Link
          href="/session/create"
          className="relative h-44 rounded-3xl overflow-hidden group active:scale-[0.98] transition-transform bg-primary"
        >
          <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/80 to-primary/40" />
          <div className="relative h-full flex flex-col justify-end p-6">
            <h3 className="text-2xl font-bold text-white">Create Session</h3>
            <p className="text-on-primary-container">Lead the pack today</p>
          </div>
          <div className="absolute top-4 right-4 bg-white/20 backdrop-blur-md p-3 rounded-full">
            <Plus size={20} className="text-white" />
          </div>
        </Link>

        <Link
          href="/session/join"
          className="relative h-44 rounded-3xl overflow-hidden group active:scale-[0.98] transition-transform bg-secondary"
        >
          <div className="absolute inset-0 bg-gradient-to-t from-secondary via-secondary/80 to-secondary/40" />
          <div className="relative h-full flex flex-col justify-end p-6">
            <h3 className="text-2xl font-bold text-white">Join Session</h3>
            <p className="text-on-secondary-container">Find a ride near you</p>
          </div>
          <div className="absolute top-4 right-4 bg-white/20 backdrop-blur-md p-3 rounded-full">
            <LogIn size={20} className="text-white" />
          </div>
        </Link>
      </section>

      {/* ── Quick Actions ── */}
      <section className="space-y-3">
        <h3 className="text-lg font-semibold text-primary">Quick Actions</h3>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          {QUICK_ACTIONS.map(({ icon: Icon, label, color, bg, href }) => (
            <Link
              key={label}
              href={href}
              className="bg-white p-5 rounded-2xl shadow-sm border border-outline-variant flex flex-col items-center justify-center gap-2 hover:bg-surface-container-low active:scale-95 transition-all text-center"
            >
              <div className={`w-12 h-12 ${bg} flex items-center justify-center rounded-full ${color}`}>
                <Icon size={22} />
              </div>
              <span className="text-sm font-bold text-primary">{label}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* ── Stats Card ── */}
      <section className="bg-primary text-on-primary rounded-3xl p-6 flex flex-col md:flex-row gap-6 items-center justify-between">
        <div className="space-y-2 text-center md:text-left">
          <p className="text-on-primary-container">Weekly Milestone</p>
          <h3 className="text-3xl font-bold flex items-center gap-2">
            452 km
            <TrendingUp size={20} className="text-live" />
          </h3>
          <p className="text-xs uppercase tracking-widest text-on-primary-container/80 font-bold">
            12% more than last week
          </p>
        </div>
        <div className="flex gap-8">
          {[
            { val: "12", label: "Rides" },
            { val: "24h", label: "Active" },
            { val: "8.4", label: "Rating" },
          ].map(({ val, label }) => (
            <div key={label} className="text-center">
              <p className="text-xl font-bold">{val}</p>
              <p className="text-xs text-on-primary-container">{label}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
