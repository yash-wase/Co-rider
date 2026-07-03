"use client";

import React from "react";
import { cn } from "@/lib/utils";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost" | "danger";
  size?: "sm" | "md" | "lg";
  fullWidth?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

export function Button({
  variant = "primary",
  size = "md",
  fullWidth = false,
  leftIcon,
  rightIcon,
  className,
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn(
        "inline-flex items-center justify-center gap-2 font-semibold rounded-xl transition-all active:scale-95 disabled:opacity-50 disabled:pointer-events-none",
        {
          "bg-primary text-on-primary shadow-lg hover:bg-primary/90": variant === "primary",
          "bg-surface border-2 border-primary text-primary hover:bg-surface-container-low": variant === "secondary",
          "bg-transparent text-on-surface-variant hover:bg-surface-container-high": variant === "ghost",
          "bg-alert-red text-white hover:bg-alert-red/90": variant === "danger",
        },
        {
          "h-9 px-4 text-sm": size === "sm",
          "h-12 px-6 text-base": size === "md",
          "h-14 px-8 text-lg": size === "lg",
        },
        fullWidth && "w-full",
        className
      )}
      {...props}
    >
      {leftIcon}
      {children}
      {rightIcon}
    </button>
  );
}
