"use client";

import Link from "next/link";
import { ArrowLeft, ChevronRight, MapPin, Clock, Bike, Zap, TrendingUp } from "lucide-react";

const RIDES = [
  { id: "1", name: "Weekend Ride", date: "25 May 2025 · 10:30 AM", distance: "15.6 km", duration: "42 min", status: "Completed" },
  { id: "2", name: "Mountain Ride", date: "18 May 2025 · 8:15 AM", distance: "32.4 km", duration: "1h 12 min", status: "Completed" },
  { id: "3", name: "Sunset Ride", date: "10 May 2025 · 5:45 PM", distance: "22.8 km", duration: "55 min", status: "Completed" },
  { id: "4", name: "Night Out Ride", date: "02 May 2025 · 9:10 PM", distance: "18.6 km", duration: "45 min", status: "Completed" },
];

export default function MyRidesPage() {
  return (
    <div className="px-4 md:px-6 max-w-3xl mx-auto py-4 space-y-6">
      <div className="flex items-center gap-3">
        <Link href="/dashboard" className="p-2 -ml-2 hover:bg-surface-container-high rounded-full transition-colors">
          <ArrowLeft size={20} className="text-primary" />
        </Link>
        <h1 className="text-xl font-bold text-primary">My Rides</h1>
      </div>

      {/* Tabs */}
      <div className="flex gap-4 border-b border-outline-variant">
        <button className="pb-3 border-b-2 border-primary text-primary font-semibold text-sm">
          History
        </button>
        <button className="pb-3 text-on-surface-variant text-sm">
          Upcoming
        </button>
      </div>

      {/* Ride List */}
      <div className="space-y-3">
        {RIDES.map((ride) => (
          <Link
            key={ride.id}
            href={`/rides/${ride.id}/summary`}
            className="flex items-center justify-between p-4 bg-white rounded-2xl border border-outline-variant card-shadow hover:bg-surface-container-low active:scale-[0.99] transition-all"
          >
            <div className="space-y-1">
              <h3 className="font-semibold text-primary">{ride.name}</h3>
              <p className="text-xs text-on-surface-variant">{ride.date}</p>
              <div className="flex items-center gap-3 mt-1 text-xs text-on-surface-variant">
                <span className="flex items-center gap-1">
                  <MapPin size={12} />
                  {ride.distance}
                </span>
                <span className="flex items-center gap-1">
                  <Clock size={12} />
                  {ride.duration}
                </span>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold text-live">
                {ride.status}
              </span>
              <ChevronRight size={16} className="text-outline" />
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
