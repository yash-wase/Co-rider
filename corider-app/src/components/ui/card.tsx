"use client";

import React from "react";
import { cn } from "@/lib/utils";

interface CardProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  hoverable?: boolean;
}

export function Card({ children, className, onClick, hoverable }: CardProps) {
  return (
    <div
      onClick={onClick}
      className={cn(
        "bg-white rounded-2xl border border-outline-variant card-shadow",
        hoverable && "hover:bg-surface-container-low cursor-pointer active:scale-[0.98] transition-all",
        onClick && "cursor-pointer",
        className
      )}
    >
      {children}
    </div>
  );
}

interface RideCardProps {
  name: string;
  memberCount: number;
  isLive?: boolean;
  subtitle?: string;
  members?: { name: string; avatarUrl?: string }[];
  onAction?: () => void;
  actionLabel?: string;
}

export function RideCard({
  name,
  memberCount,
  isLive,
  subtitle,
  members = [],
  onAction,
  actionLabel = "View Map",
}: RideCardProps) {
  return (
    <Card className="p-4 flex flex-col gap-3 min-w-[280px] shrink-0">
      <div className="flex justify-between items-start">
        {isLive ? (
          <div className="bg-live/10 text-live px-2 py-0.5 rounded-full flex items-center gap-1.5">
            <span className="w-2 h-2 bg-live rounded-full animate-live-pulse" />
            <span className="text-[10px] font-bold uppercase tracking-wider">Live</span>
          </div>
        ) : (
          <div className="bg-surface-container text-on-surface-variant px-2 py-0.5 rounded-full">
            <span className="text-[10px] font-bold uppercase tracking-wider">
              {subtitle || "Scheduled"}
            </span>
          </div>
        )}
        {isLive && (
          <span className="text-xs text-on-surface-variant">
            {subtitle}
          </span>
        )}
      </div>

      <div>
        <h4 className="text-lg font-semibold text-primary">{name}</h4>
        <p className="text-sm text-on-surface-variant">
          {memberCount} Rider{memberCount !== 1 ? "s" : ""}{" "}
          {isLive ? "Active" : "Joined"}
        </p>
      </div>

      <div className="flex items-center justify-between mt-1">
        <div className="flex -space-x-2">
          {members.slice(0, 3).map((m, i) => (
            <div
              key={i}
              className="w-8 h-8 rounded-full bg-primary-container text-on-primary-container flex items-center justify-center text-xs font-bold ring-2 ring-white"
            >
              {m.name[0]}
            </div>
          ))}
          {members.length > 3 && (
            <div className="w-8 h-8 rounded-full bg-surface-container-high text-on-surface flex items-center justify-center text-[10px] font-bold ring-2 ring-white">
              +{members.length - 3}
            </div>
          )}
        </div>
        {onAction && (
          <button
            onClick={onAction}
            className="bg-primary text-on-primary text-sm font-semibold px-4 py-2 rounded-lg active:scale-95 transition-transform"
          >
            {actionLabel}
          </button>
        )}
      </div>
    </Card>
  );
}
