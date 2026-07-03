"use client";

import Link from "next/link";
import { Bell, Settings } from "lucide-react";

export function TopBar() {
  return (
    <header className="fixed top-0 w-full z-50 flex justify-between items-center px-4 h-16 bg-surface/90 backdrop-blur-md shadow-sm md:hidden">
      <h1 className="text-xl font-bold tracking-tight text-primary">
        Co-Rider
      </h1>
      <div className="flex items-center gap-2">
        <button className="p-2 rounded-full hover:bg-surface-container-high transition-colors active:scale-95">
          <Bell size={22} className="text-primary" />
        </button>
        <Link
          href="/settings"
          className="p-2 rounded-full hover:bg-surface-container-high transition-colors active:scale-95"
        >
          <Settings size={22} className="text-primary" />
        </Link>
      </div>
    </header>
  );
}
