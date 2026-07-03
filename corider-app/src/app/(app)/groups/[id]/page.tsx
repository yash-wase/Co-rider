"use client";

import Link from "next/link";
import { ArrowLeft, UserPlus, Share2 } from "lucide-react";
import { Button, LiveBadge } from "@/components/ui";

const MEMBERS = [
  { name: "Yash Sharma", role: "Leader", isOnline: true },
  { name: "Sneha Patel", role: "Member", isOnline: true },
  { name: "Arjun Rao", role: "Member", isOnline: false },
  { name: "Priya Singh", role: "Member", isOnline: true },
  { name: "Rahul Kumar", role: "Member", isOnline: false },
];

const PAST_RIDES = [
  { name: "Weekend Adventure", date: "10 May 2025", distance: "42.3 km" },
  { name: "Morning Sprint", date: "3 May 2025", distance: "18.5 km" },
];

export default function GroupDetailPage() {
  return (
    <div className="px-4 md:px-6 max-w-3xl mx-auto py-4 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Link href="/groups" className="p-2 -ml-2 hover:bg-surface-container-high rounded-full transition-colors">
            <ArrowLeft size={20} className="text-primary" />
          </Link>
          <div>
            <h1 className="text-xl font-bold text-primary">Weekend Ride</h1>
            <p className="text-sm text-on-surface-variant">5 Members</p>
          </div>
        </div>
        <LiveBadge status="live" />
      </div>

      {/* Actions */}
      <div className="flex gap-3">
        <Button variant="primary" size="sm" leftIcon={<Share2 size={16} />} className="flex-1">
          Invite
        </Button>
        <Button variant="secondary" size="sm" leftIcon={<UserPlus size={16} />} className="flex-1">
          Add Member
        </Button>
      </div>

      {/* Members */}
      <section className="space-y-3">
        <h3 className="font-semibold text-primary">Members</h3>
        <div className="space-y-2">
          {MEMBERS.map((m) => (
            <div
              key={m.name}
              className="flex items-center justify-between p-3 bg-white rounded-xl border border-outline-variant"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary-container text-on-primary-container flex items-center justify-center font-bold">
                  {m.name[0]}
                </div>
                <div>
                  <p className="font-medium text-on-surface">{m.name}</p>
                  <p className="text-xs text-on-surface-variant">{m.role}</p>
                </div>
              </div>
              <span className={`w-2.5 h-2.5 rounded-full ${m.isOnline ? "bg-live" : "bg-outline-variant"}`} />
            </div>
          ))}
        </div>
      </section>

      {/* Previous Rides */}
      <section className="space-y-3">
        <h3 className="font-semibold text-primary">Previous Rides</h3>
        <div className="space-y-2">
          {PAST_RIDES.map((r) => (
            <div
              key={r.name}
              className="flex items-center justify-between p-3 bg-white rounded-xl border border-outline-variant"
            >
              <div>
                <p className="font-medium text-on-surface">{r.name}</p>
                <p className="text-xs text-on-surface-variant">{r.date}</p>
              </div>
              <span className="text-sm font-semibold text-primary">
                {r.distance}
              </span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
