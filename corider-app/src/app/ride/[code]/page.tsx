"use client";

import dynamic from "next/dynamic";

const LiveRideMap = dynamic(() => import("@/features/ride-map/live-ride-map"), { ssr: false });

export default function RideMapPage() {
  return <LiveRideMap />;
}
