"use client";

import { BottomNav, Sidebar, TopBar } from "@/components/navigation";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <TopBar />
      <Sidebar />
      <main className="pt-16 md:pt-0 pb-[80px] md:pb-0 lg:pl-64 min-h-[100dvh]">
        {children}
      </main>
      <BottomNav />
    </>
  );
}
