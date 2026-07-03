"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import {
  Home,
  Map,
  Users,
  User,
} from "lucide-react";

const NAV_ITEMS = [
  { href: "/dashboard", label: "Home", icon: Home },
  { href: "/ride", label: "Live Map", icon: Map },
  { href: "/groups", label: "Groups", icon: Users },
  { href: "/profile", label: "Profile", icon: User },
];

export function BottomNav() {
  const pathname = usePathname();

  // Hide on certain routes
  const hideOn = ["/ride/", "/login", "/register", "/"];
  if (hideOn.some((r) => r === pathname || (r.endsWith("/") && pathname.startsWith(r) && r !== "/"))) {
    // But show for /ride exact
  }
  const shouldHide = pathname === "/" || pathname === "/login" || pathname === "/register";
  if (shouldHide) return null;

  // Hide on live ride map (full screen experience)
  if (pathname.startsWith("/ride/") && pathname.split("/").length > 2) return null;

  return (
    <nav className="md:hidden fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-2 bg-surface nav-shadow h-[72px] border-t border-outline-variant safe-bottom">
      {NAV_ITEMS.map(({ href, label, icon: Icon }) => {
        const isActive = pathname === href || pathname.startsWith(href + "/");
        return (
          <Link
            key={href}
            href={href}
            className={cn(
              "flex flex-col items-center justify-center px-4 py-1 rounded-xl transition-all duration-200 active:scale-90",
              isActive
                ? "bg-primary-container text-on-primary-container"
                : "text-on-surface-variant hover:text-primary"
            )}
          >
            <Icon size={24} fill={isActive ? "currentColor" : "none"} strokeWidth={isActive ? 0 : 2} />
            <span className="text-[12px] font-medium mt-0.5">{label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
