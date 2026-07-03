"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, Bike, BarChart3, Settings, HelpCircle, LogOut, ChevronRight } from "lucide-react";
import { getInitials } from "@/lib/utils";

export default function ProfilePage() {
  const router = useRouter();
  const [user, setUser] = useState<{ name: string; email: string; phone?: string } | null>(null);

  useEffect(() => {
    try {
      const stored = localStorage.getItem("cr_user");
      if (stored) setUser(JSON.parse(stored));
    } catch {}
  }, []);

  function handleLogout() {
    localStorage.removeItem("cr_token");
    localStorage.removeItem("cr_user");
    localStorage.removeItem("cr_active_session");
    router.push("/login");
  }

  const displayName = user?.name || "User";
  const displayEmail = user?.email || "";
  const displayPhone = user?.phone || "";
  const initials = getInitials(displayName);

  return (
    <div className="px-4 md:px-6 max-w-3xl mx-auto py-4 space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Link href="/dashboard" className="p-2 -ml-2 hover:bg-surface-container-high rounded-full transition-colors md:hidden">
            <ArrowLeft size={20} className="text-primary" />
          </Link>
          <h1 className="text-xl font-bold text-primary">Profile</h1>
        </div>
        <Link href="/settings" className="p-2 hover:bg-surface-container-high rounded-full transition-colors">
          <Settings size={20} className="text-primary" />
        </Link>
      </div>

      <div className="flex flex-col items-center gap-3 py-4">
        <div className="w-20 h-20 rounded-full bg-primary-container text-on-primary-container flex items-center justify-center text-2xl font-bold">
          {initials}
        </div>
        <div className="text-center">
          <h2 className="text-xl font-bold text-primary">{displayName}</h2>
          {displayEmail && !displayEmail.includes("@phone.corider") && (
            <p className="text-sm text-on-surface-variant">{displayEmail}</p>
          )}
          {displayPhone && (
            <p className="text-sm text-on-surface-variant">{displayPhone}</p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-3 gap-3">
        {[{ label: "Total Rides", value: "24" }, { label: "Total Distance", value: "478 km" }, { label: "Sync Score", value: "96%" }].map(({ label, value }) => (
          <div key={label} className="bg-white p-4 rounded-xl border border-outline-variant text-center card-shadow">
            <p className="text-lg font-bold text-primary">{value}</p>
            <p className="text-[10px] text-on-surface-variant uppercase tracking-wider font-medium">{label}</p>
          </div>
        ))}
      </div>

      <div className="space-y-1">
        {[{ icon: Bike, label: "My Rides", href: "/rides" }, { icon: BarChart3, label: "My Stats", href: "#" }, { icon: Settings, label: "Settings", href: "/settings" }, { icon: HelpCircle, label: "Help & Support", href: "#" }].map(({ icon: Icon, label, href }) => (
          <Link key={label} href={href} className="flex items-center justify-between p-4 hover:bg-surface-container-low rounded-xl transition-colors">
            <div className="flex items-center gap-3"><Icon size={20} className="text-on-surface-variant" /><span className="font-medium text-on-surface">{label}</span></div>
            <ChevronRight size={18} className="text-outline" />
          </Link>
        ))}
      </div>

      <button
        onClick={handleLogout}
        className="w-full flex items-center justify-center gap-2 py-3 text-alert-red font-semibold hover:bg-alert-red/5 rounded-xl transition-colors"
      >
        <LogOut size={18} /> Log Out
      </button>
    </div>
  );
}
