"use client";

import { useEffect, useRef, useCallback } from "react";
import { useMapStore } from "@/stores/map-store";
import type { RiderLocation } from "@/types";

export function useGeolocation(userId: string = "self") {
  const { setMyLocation, auo, updateAUO } = useMapStore();
  const lastPosRef = useRef<{ lat: number; lng: number } | null>(null);
  const lastBroadcastRef = useRef(0);

  const computeInterval = useCallback(
    (speed: number, displacement: number): number => {
      if (displacement > 20) return Math.min(auo.currentInterval, 2000);
      if (speed < 3) return 30000;
      if (speed < 10) return 10000;
      if (speed < 30) return 5000;
      if (speed < 60) return 3000;
      if (speed < 100) return 2000;
      return 1500;
    },
    [auo.currentInterval]
  );

  useEffect(() => {
    if (!navigator.geolocation) return;

    const watchId = navigator.geolocation.watchPosition(
      (pos) => {
        const loc: RiderLocation = {
          userId,
          lat: pos.coords.latitude,
          lng: pos.coords.longitude,
          speed: (pos.coords.speed ?? 0) * 3.6,
          heading: pos.coords.heading ?? 0,
          accuracy: pos.coords.accuracy,
          timestamp: Date.now(),
        };

        setMyLocation(loc);

        // AUO computation
        const lastPos = lastPosRef.current;
        let displacement = 999;
        if (lastPos) {
          displacement =
            Math.sqrt(
              Math.pow(loc.lat - lastPos.lat, 2) +
                Math.pow(loc.lng - lastPos.lng, 2)
            ) * 111000;
        }

        const newInterval = computeInterval(loc.speed, displacement);
        updateAUO({ currentInterval: newInterval });
        lastPosRef.current = { lat: loc.lat, lng: loc.lng };
      },
      () => {},
      {
        enableHighAccuracy: true,
        maximumAge: 1000,
        timeout: 5000,
      }
    );

    return () => navigator.geolocation.clearWatch(watchId);
  }, [userId, setMyLocation, updateAUO, computeInterval]);
}
