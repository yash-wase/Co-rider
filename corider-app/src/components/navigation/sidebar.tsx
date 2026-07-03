"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import {
  LayoutDashboard,
  Map,
  Users,
  Shield,
  BarChart3,
  Plus,
} from "lucide-react";

const SIDEBAR_ITEMS = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/ride", label: "Map View", icon: Map },
  { href: "/groups", label: "Fleet Groups", icon: Users },
  { href: "/alerts", label: "Safety Hub", icon: Shield },
  { href: "/rides", label: "Analytics", icon: BarChart3 },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden lg:flex flex-col h-screen fixed left-0 top-0 p-4 gap-6 w-64 border-r border-outline-variant bg-surface-container-low z-50">
      {/* Brand */}
      <div className="flex flex-col gap-1">
        <h2 className="text-2xl font-bold text-primary tracking-tight">
          Co-Rider
        </h2>
        <p className="text-sm text-on-surface-variant">Operational OS</p>
      </div>

      {/* Nav */}
      <nav className="flex flex-col gap-1">
        {SIDEBAR_ITEMS.map(({ href, label, icon: Icon }) => {
          const isActive = pathname === href || pathname.startsWith(href + "/");
          return (
            <Link
              key={href}
              href={href}
              className={cn(
                "flex items-center gap-3 px-4 py-3 rounded-lg transition-colors font-medium",
                isActive
                  ? "bg-secondary-container text-on-secondary-container font-semibold"
                  : "text-on-surface-variant hover:bg-surface-container-high"
              )}
            >
              <Icon size={20} />
              <span>{label}</span>
            </Link>
          );
        })}
      </nav>

      {/* CTA */}
      <Link
        href="/session/create"
        className="mt-auto bg-primary text-on-primary font-bold py-4 px-6 rounded-xl shadow-lg active:scale-95 transition-transform text-center flex items-center justify-center gap-2"
      >
        <Plus size={20} />
        Start New Ride
      </Link>
    </aside>
  );
}
