"use client";

import Link from "next/link";
import { ArrowLeft, AlertTriangle, Wrench, Hand, Radio } from "lucide-react";

const ALERTS = [
  { type: "hazard", icon: AlertTriangle, title: "Hazard Ahead", desc: "Rider 2 reported hazard 200 m ahead", time: "Now", color: "text-alert-red", bg: "bg-alert-red/10" },
  { type: "breakdown", icon: Wrench, title: "Breakdown", desc: "Rider 3 reported breakdown. Need assistance", time: "2m ago", color: "text-warning-amber", bg: "bg-warning-amber/10" },
  { type: "stop", icon: Hand, title: "Stop Ahead", desc: "Rider 1 marked a stop in 500 m", time: "5m ago", color: "text-warning-amber", bg: "bg-warning-amber/10" },
  { type: "traffic", icon: Radio, title: "Traffic Jam", desc: "Heavy traffic reported 2 km ahead", time: "10m ago", color: "text-on-surface-variant", bg: "bg-surface-container" },
];

export default function AlertsPage() {
  return (
    <div className="px-4 md:px-6 max-w-3xl mx-auto py-4 space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Link href="/dashboard" className="p-2 -ml-2 hover:bg-surface-container-high rounded-full transition-colors">
            <ArrowLeft size={20} className="text-primary" />
          </Link>
          <h1 className="text-xl font-bold text-primary">Alerts</h1>
        </div>
        <button className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-surface-container-high transition-colors">
          <span className="text-on-surface-variant text-lg">⋮</span>
        </button>
      </div>

      <div className="space-y-3">
        {ALERTS.map((alert, i) => (
          <div
            key={i}
            className="flex items-start gap-3 p-4 bg-white rounded-2xl border border-outline-variant card-shadow"
          >
            <div className={`w-10 h-10 ${alert.bg} rounded-xl flex items-center justify-center ${alert.color} shrink-0`}>
              <alert.icon size={20} />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between">
                <h3 className="font-semibold text-on-surface">{alert.title}</h3>
                <span className="text-xs text-on-surface-variant shrink-0">{alert.time}</span>
              </div>
              <p className="text-sm text-on-surface-variant mt-0.5">
                {alert.desc}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
