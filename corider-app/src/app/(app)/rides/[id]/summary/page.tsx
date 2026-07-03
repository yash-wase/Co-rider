"use client";

import Link from "next/link";
import { ArrowLeft, Share2, MapPin, Clock, Zap, Users, Target, AlertCircle, CheckCircle, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui";

export default function TripSummaryPage() {
  return (
    <div className="px-4 md:px-6 max-w-3xl mx-auto py-4 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Link href="/rides" className="p-2 -ml-2 hover:bg-surface-container-high rounded-full transition-colors">
            <ArrowLeft size={20} className="text-primary" />
          </Link>
          <h1 className="text-xl font-bold text-primary">Trip Summary</h1>
        </div>
        <button className="p-2 hover:bg-surface-container-high rounded-full transition-colors">
          <Share2 size={20} className="text-primary" />
        </button>
      </div>

      {/* Ride Info */}
      <div className="space-y-1">
        <div className="flex items-center gap-2">
          <h2 className="text-2xl font-bold text-primary">Weekend Ride</h2>
          <span className="bg-live/10 text-live text-xs font-bold px-2 py-0.5 rounded-full">
            Completed
          </span>
        </div>
        <p className="text-sm text-on-surface-variant">
          25 May 2025 · 10:30 AM
        </p>
        <p className="text-xs text-on-surface-variant">ID: #CR-78562</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-3">
        {[
          { icon: MapPin, value: "15.6 km", label: "Total Distance" },
          { icon: Clock, value: "42 min", label: "Total Time" },
          { icon: Zap, value: "44 km/h", label: "Avg Speed" },
        ].map(({ icon: Icon, value, label }) => (
          <div
            key={label}
            className="bg-white p-4 rounded-xl border border-outline-variant text-center card-shadow"
          >
            <Icon size={18} className="text-primary mx-auto mb-1" />
            <p className="font-bold text-primary">{value}</p>
            <p className="text-[10px] text-on-surface-variant">{label}</p>
          </div>
        ))}
      </div>

      {/* Route Overview */}
      <section className="space-y-2">
        <h3 className="font-semibold text-primary">Route Overview</h3>
        <div className="h-40 bg-surface-container rounded-2xl border border-outline-variant flex items-center justify-center text-on-surface-variant text-sm">
          Map route preview will render here
        </div>
      </section>

      {/* Group Performance */}
      <section className="space-y-3">
        <h3 className="font-semibold text-primary">Group Performance</h3>
        <div className="grid grid-cols-3 gap-3">
          {[
            { value: "5", label: "Members", icon: Users },
            { value: "98%", label: "Sync Score", icon: Target },
            { value: "2", label: "Stops", icon: AlertCircle },
          ].map(({ value, label, icon: Icon }) => (
            <div
              key={label}
              className="bg-white p-4 rounded-xl border border-outline-variant text-center card-shadow"
            >
              <p className="text-xl font-bold text-primary">{value}</p>
              <p className="text-xs text-on-surface-variant">{label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* AI Insights */}
      <section className="space-y-3">
        <h3 className="font-semibold text-primary">AI Insights</h3>
        <div className="space-y-2">
          {[
            { icon: CheckCircle, color: "text-live", text: "Great ride! Your group stayed well synchronized." },
            { icon: TrendingUp, color: "text-secondary", text: "Traffic prediction was accurate 87% of the time." },
            { icon: Zap, color: "text-live", text: "You saved ~12% time with optimized routing." },
          ].map(({ icon: Icon, color, text }, i) => (
            <div key={i} className="flex items-start gap-3 p-3 bg-white rounded-xl border border-outline-variant">
              <Icon size={20} className={color} />
              <p className="text-sm text-on-surface">{text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Actions */}
      <div className="flex gap-3 pb-4">
        <Button variant="secondary" fullWidth>
          View Detailed Report
        </Button>
        <Button variant="primary" fullWidth>
          Share Trip
        </Button>
      </div>
    </div>
  );
}
