"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { LiveBadge } from "@/components/ui";

const GROUPS = [
  { id: "1", name: "Weekend Ride", members: 5, isLive: true },
  { id: "2", name: "Mountain Explorers", members: 8, isLive: false },
  { id: "3", name: "City Sunday Riders", members: 6, isLive: false },
  { id: "4", name: "Long Ride Squad", members: 10, isLive: true },
];

export default function GroupsPage() {
  return (
    <div className="px-4 md:px-6 max-w-3xl mx-auto py-4 space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Link href="/dashboard" className="p-2 -ml-2 hover:bg-surface-container-high rounded-full transition-colors">
            <ArrowLeft size={20} className="text-primary" />
          </Link>
          <h1 className="text-xl font-bold text-primary">Groups</h1>
        </div>
        <Link href="/session/create" className="w-8 h-8 bg-primary text-on-primary rounded-full flex items-center justify-center text-lg font-bold active:scale-95 transition-transform">
          +
        </Link>
      </div>

      {/* Tabs */}
      <div className="flex gap-4 border-b border-outline-variant">
        <button className="pb-3 border-b-2 border-primary text-primary font-semibold text-sm">
          My Groups
        </button>
        <button className="pb-3 text-on-surface-variant text-sm">
          Invitations
        </button>
      </div>

      {/* Group List */}
      <div className="space-y-3">
        {GROUPS.map((group) => (
          <Link
            key={group.id}
            href={`/groups/${group.id}`}
            className="flex items-center justify-between p-4 bg-white rounded-2xl border border-outline-variant card-shadow hover:bg-surface-container-low active:scale-[0.99] transition-all"
          >
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <h3 className="font-semibold text-primary">{group.name}</h3>
                {group.isLive && <LiveBadge />}
              </div>
              <p className="text-sm text-on-surface-variant">
                {group.members} Members
              </p>
              <div className="flex -space-x-1.5 mt-1">
                {Array.from({ length: Math.min(group.members, 4) }).map((_, i) => (
                  <div
                    key={i}
                    className="w-6 h-6 rounded-full bg-primary-container text-on-primary-container flex items-center justify-center text-[9px] font-bold ring-2 ring-white"
                  >
                    {String.fromCharCode(65 + i)}
                  </div>
                ))}
              </div>
            </div>
            {group.isLive ? (
              <span className="text-xs text-live font-semibold">● Live</span>
            ) : (
              <span className="text-xs text-on-surface-variant">Offline</span>
            )}
          </Link>
        ))}
      </div>
    </div>
  );
}
