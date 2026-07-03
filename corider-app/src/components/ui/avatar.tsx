"use client";

import { cn, getInitials } from "@/lib/utils";

interface AvatarProps {
  src?: string;
  name: string;
  size?: "sm" | "md" | "lg";
  className?: string;
}

export function Avatar({ src, name, size = "md", className }: AvatarProps) {
  const sizeClasses = {
    sm: "w-8 h-8 text-xs",
    md: "w-10 h-10 text-sm",
    lg: "w-14 h-14 text-base",
  };

  if (src) {
    return (
      <img
        src={src}
        alt={name}
        className={cn(
          "rounded-full object-cover ring-2 ring-white",
          sizeClasses[size],
          className
        )}
      />
    );
  }

  return (
    <div
      className={cn(
        "rounded-full bg-primary-container text-on-primary-container flex items-center justify-center font-bold ring-2 ring-white",
        sizeClasses[size],
        className
      )}
    >
      {getInitials(name)}
    </div>
  );
}

interface AvatarStackProps {
  users: { name: string; avatarUrl?: string }[];
  max?: number;
  size?: "sm" | "md";
}

export function AvatarStack({ users, max = 3, size = "sm" }: AvatarStackProps) {
  const visible = users.slice(0, max);
  const remaining = users.length - max;

  return (
    <div className="flex -space-x-2">
      {visible.map((user, i) => (
        <Avatar key={i} src={user.avatarUrl} name={user.name} size={size} />
      ))}
      {remaining > 0 && (
        <div
          className={cn(
            "rounded-full bg-surface-container-high text-on-surface flex items-center justify-center font-bold ring-2 ring-white",
            size === "sm" ? "w-8 h-8 text-[10px]" : "w-10 h-10 text-xs"
          )}
        >
          +{remaining}
        </div>
      )}
    </div>
  );
}
