"use client";

import { cn } from "@/lib/utils";

interface LiveBadgeProps {
  status?: "live" | "offline" | "reconnecting";
  size?: "sm" | "md";
  className?: string;
}

export function LiveBadge({ status = "live", size = "sm", className }: LiveBadgeProps) {
  const config = {
    live: { bg: "bg-live/10", dot: "bg-live", text: "text-live", label: "Live" },
    offline: { bg: "bg-on-surface-variant/10", dot: "bg-on-surface-variant", text: "text-on-surface-variant", label: "Offline" },
    reconnecting: { bg: "bg-warning-amber/10", dot: "bg-warning-amber", text: "text-warning-amber", label: "Reconnecting" },
  }[status];

  return (
    <div
      className={cn(
        "inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full",
        config.bg,
        config.text,
        className
      )}
    >
      <span
        className={cn(
          "rounded-full",
          config.dot,
          status === "live" && "animate-live-pulse",
          size === "sm" ? "w-2 h-2" : "w-2.5 h-2.5"
        )}
      />
      <span
        className={cn(
          "font-bold uppercase tracking-wider",
          size === "sm" ? "text-[10px]" : "text-xs"
        )}
      >
        {config.label}
      </span>
    </div>
  );
}
