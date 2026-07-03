"use client";

import Link from "next/link";
import { ArrowLeft, ChevronRight } from "lucide-react";

const MENU = [
  { section: "Preferences", items: [
    { label: "Units", value: "KM, km/h" },
    { label: "Map Style", value: "Light" },
    { label: "Voice Guide", value: "English (India)" },
    { label: "Notifications", value: "All Alerts" },
  ]},
  { section: "Account", items: [
    { label: "Edit Profile", href: "/profile" },
    { label: "Change Password" },
  ]},
  { section: "Other", items: [
    { label: "About Co-Rider" },
    { label: "Privacy Policy" },
  ]},
];

export default function SettingsPage() {
  return (
    <div className="px-4 md:px-6 max-w-3xl mx-auto py-4 space-y-6">
      <div className="flex items-center gap-3">
        <Link href="/dashboard" className="p-2 -ml-2 hover:bg-surface-container-high rounded-full transition-colors">
          <ArrowLeft size={20} className="text-primary" />
        </Link>
        <h1 className="text-xl font-bold text-primary">Settings</h1>
      </div>
      {MENU.map((sec) => (
        <section key={sec.section} className="space-y-1">
          <h3 className="text-sm font-semibold text-on-surface-variant uppercase tracking-wider px-1">{sec.section}</h3>
          {sec.items.map((item) => (
            <Link key={item.label} href={(item as {href?:string}).href || "#"} className="flex items-center justify-between p-4 hover:bg-surface-container-low rounded-xl transition-colors">
              <span className="text-on-surface">{item.label}</span>
              <div className="flex items-center gap-1 text-on-surface-variant">
                {(item as {value?:string}).value && <span className="text-sm">{(item as {value?:string}).value}</span>}
                <ChevronRight size={16} />
              </div>
            </Link>
          ))}
        </section>
      ))}
    </div>
  );
}
