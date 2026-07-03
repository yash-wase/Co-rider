"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { useRouter, useParams } from "next/navigation";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { useMapStore } from "@/stores/map-store";
import { useSocketStore } from "@/stores/socket-store";
import {
  ArrowLeft, Users, MessageCircle, Crosshair, AlertTriangle, Mic,
  Navigation, X, Clock, MapPin, Gauge, Play, Square, RotateCcw,
} from "lucide-react";
import type { RiderLocation } from "@/types";
import { calculateDistance, formatDistance, formatDuration, getInitials } from "@/lib/utils";

/* ── Default locations (Mumbai) ── */
const DEFAULT_USER = { lat: 19.076, lng: 72.8777 };
const DEFAULT_DEST = { lat: 19.228, lng: 72.8561, address: "Gorai Beach, Mumbai" };

/* ── Demo riders relative to user start ── */
function makeDemoRiders(baseLat: number, baseLng: number): RiderLocation[] {
  return [
    { userId: "rider-1", lat: baseLat - 0.003, lng: baseLng + 0.002, speed: 0, heading: 0, accuracy: 5, timestamp: Date.now() },
    { userId: "rider-2", lat: baseLat + 0.002, lng: baseLng - 0.001, speed: 0, heading: 0, accuracy: 8, timestamp: Date.now() },
  ];
}

const RIDER_NAMES: Record<string, string> = { "rider-1": "Sneha", "rider-2": "Arjun" };

/* ── Icons ── */
function riderIcon(label: string, isSelf: boolean) {
  const s = isSelf ? 44 : 36;
  return L.divIcon({
    className: "rider-marker",
    html: `<div style="width:${s}px;height:${s}px;border-radius:50%;background:${isSelf ? "#003422" : "#0f4c35"};color:#fff;font-weight:700;font-size:${isSelf ? 14 : 12}px;display:flex;align-items:center;justify-content:center;border:3px solid ${isSelf ? "#22C55E" : "#fff"};box-shadow:0 2px 8px rgba(0,0,0,.3);font-family:Inter,sans-serif">${label}</div>`,
    iconSize: [s, s], iconAnchor: [s / 2, s / 2],
  });
}
function destIcon() {
  return L.divIcon({
    className: "dest-marker",
    html: `<div style="width:36px;height:36px;border-radius:50%;background:#E53935;border:3px solid #fff;display:flex;align-items:center;justify-content:center;box-shadow:0 2px 12px rgba(0,0,0,.3)"><svg width="18" height="18" viewBox="0 0 24 24" fill="#fff"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/></svg></div>`,
    iconSize: [36, 36], iconAnchor: [18, 36],
  });
}

/* ── OSRM route fetcher ── */
async function fetchRoute(from: [number, number], to: [number, number]): Promise<[number, number][]> {
  try {
    const url = `https://router.project-osrm.org/route/v1/driving/${from[1]},${from[0]};${to[1]},${to[0]}?overview=full&geometries=geojson`;
    const res = await fetch(url);
    const data = await res.json();
    if (data.routes?.[0]) {
      return data.routes[0].geometry.coordinates.map((c: number[]) => [c[1], c[0]] as [number, number]);
    }
  } catch { /* fallback */ }
  // Straight-line fallback
  return [from, to];
}

type TripPhase = "preview" | "active" | "ended";

export default function LiveRideMap() {
  const router = useRouter();
  const params = useParams();
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const markersRef = useRef<Map<string, L.Marker>>(new Map());
  const routeLineRef = useRef<L.Polyline | null>(null);
  const destMarkerRef = useRef<L.Marker | null>(null);
  const demoRidersRef = useRef<RiderLocation[]>([]);
  const routeCoordsRef = useRef<[number, number][]>([]);
  const simIdxRef = useRef(0);

  const { myLocation, setMyLocation, updateRiderLocation } = useMapStore();
  const connectionStatus = useSocketStore((s) => s.status);

  const [phase, setPhase] = useState<TripPhase>("preview");
  const [speed, setSpeed] = useState(0);
  const [showPanel, setShowPanel] = useState(true);
  const [userInitial, setUserInitial] = useState("Y");
  const [userName, setUserName] = useState("You");
  const [auo, setAuo] = useState({ interval: 3000, updates: 0 });

  // Session data
  const [sessionDest, setSessionDest] = useState<{ lat: number; lng: number; address: string }>(DEFAULT_DEST);
  const [sessionName, setSessionName] = useState("Ride Session");
  const [userStart, setUserStart] = useState(DEFAULT_USER);

  // Computed trip metrics
  const [distRemaining, setDistRemaining] = useState(0);
  const [etaMinutes, setEtaMinutes] = useState(0);

  /* ── 1. Load session + user from localStorage ── */
  useEffect(() => {
    try {
      const u = JSON.parse(localStorage.getItem("cr_user") || "{}");
      if (u.name) {
        setUserName(u.name);
        setUserInitial(getInitials(u.name).charAt(0));
      }
    } catch {}

    try {
      const s = JSON.parse(localStorage.getItem("cr_active_session") || "{}");
      if (s.name) setSessionName(s.name);
      if (s.destination?.lat) {
        setSessionDest({ lat: s.destination.lat, lng: s.destination.lng, address: s.destination.address || "Destination" });
      }
    } catch {}
  }, []);

  /* ── 2. Initialize map ── */
  useEffect(() => {
    if (!mapRef.current || mapInstanceRef.current) return;

    const map = L.map(mapRef.current, {
      center: [userStart.lat, userStart.lng],
      zoom: 13,
      zoomControl: false,
      attributionControl: false,
    });
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", { maxZoom: 19 }).addTo(map);
    mapInstanceRef.current = map;

    // Place self marker at default start
    const selfM = L.marker([userStart.lat, userStart.lng], { icon: riderIcon(userInitial, true), zIndexOffset: 1000 }).addTo(map);
    selfM.bindTooltip(userName, { direction: "top", offset: [0, -24] });
    markersRef.current.set("self", selfM);

    // Place destination marker
    const dM = L.marker([sessionDest.lat, sessionDest.lng], { icon: destIcon() }).addTo(map);
    dM.bindTooltip(sessionDest.address.split(",")[0], { permanent: false, direction: "top", offset: [0, -20] });
    destMarkerRef.current = dM;

    // Place demo riders
    const demos = makeDemoRiders(userStart.lat, userStart.lng);
    demoRidersRef.current = demos;
    demos.forEach((r) => {
      const m = L.marker([r.lat, r.lng], { icon: riderIcon(RIDER_NAMES[r.userId]?.[0] || "R", false) }).addTo(map);
      m.bindTooltip(RIDER_NAMES[r.userId] || r.userId, { direction: "top", offset: [0, -20] });
      markersRef.current.set(r.userId, m);
    });

    // Fetch and draw route
    fetchRoute([userStart.lat, userStart.lng], [sessionDest.lat, sessionDest.lng]).then((coords) => {
      routeCoordsRef.current = coords;
      const line = L.polyline(coords, { color: "#1a73e8", weight: 6, opacity: 0.85 }).addTo(map);
      routeLineRef.current = line;
      map.fitBounds(line.getBounds(), { padding: [60, 60] });

      // Compute initial distance
      const dKm = calculateDistance(userStart.lat, userStart.lng, sessionDest.lat, sessionDest.lng);
      setDistRemaining(dKm);
      setEtaMinutes(Math.round((dKm / 40) * 60)); // assume 40 km/h avg
    });

    return () => { map.remove(); mapInstanceRef.current = null; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /* ── 3. Start Trip: simulate movement along route ── */
  useEffect(() => {
    if (phase !== "active") return;
    const coords = routeCoordsRef.current;
    if (coords.length < 2) return;

    simIdxRef.current = 0;
    const intervalId = setInterval(() => {
      const idx = simIdxRef.current;
      if (idx >= coords.length - 1) {
        setPhase("ended");
        clearInterval(intervalId);
        return;
      }

      const [lat, lng] = coords[idx];
      const nextIdx = Math.min(idx + 1, coords.length - 1);
      const [nlat, nlng] = coords[nextIdx];

      // Heading
      const heading = (Math.atan2(nlng - lng, nlat - lat) * 180) / Math.PI;
      const simSpeed = 35 + Math.random() * 20;

      const loc: RiderLocation = { userId: "self", lat, lng, speed: simSpeed, heading, accuracy: 4, timestamp: Date.now() };
      setMyLocation(loc);
      setSpeed(Math.round(simSpeed));

      // Update self marker
      const selfM = markersRef.current.get("self");
      if (selfM) selfM.setLatLng([lat, lng]);

      // Pan map to follow user
      mapInstanceRef.current?.panTo([lat, lng], { animate: true, duration: 0.5 });

      // Update remaining distance & ETA
      const dKm = calculateDistance(lat, lng, sessionDest.lat, sessionDest.lng);
      setDistRemaining(dKm);
      setEtaMinutes(Math.max(1, Math.round((dKm / Math.max(simSpeed, 10)) * 60)));

      // AUO updates
      setAuo((prev) => ({ interval: simSpeed > 60 ? 2000 : simSpeed < 5 ? 10000 : 3000, updates: prev.updates + 1 }));

      // Move demo riders along route too (offset behind)
      demoRidersRef.current.forEach((r, ri) => {
        const rIdx = Math.max(0, idx - (ri + 1) * 3);
        if (rIdx < coords.length) {
          const [rl, rln] = coords[rIdx];
          r.lat = rl + (Math.random() - 0.5) * 0.0003;
          r.lng = rln + (Math.random() - 0.5) * 0.0003;
          r.speed = 30 + Math.random() * 20;
          const m = markersRef.current.get(r.userId);
          if (m) m.setLatLng([r.lat, r.lng]);
          updateRiderLocation({ ...r, timestamp: Date.now() });
        }
      });

      // Advance along route (skip points to simulate ~40 km/h)
      simIdxRef.current = idx + Math.max(1, Math.floor(coords.length / 120));
    }, 1500);

    return () => clearInterval(intervalId);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase]);

  /* ── Recenter ── */
  function recenter() {
    const map = mapInstanceRef.current;
    const loc = myLocation;
    const selfM = markersRef.current.get("self");
    if (map && selfM) {
      map.setView(selfM.getLatLng(), 15, { animate: true });
    } else if (map && loc) {
      map.setView([loc.lat, loc.lng], 15, { animate: true });
    }
  }

  /* ── Start / Stop / Reset ── */
  function startTrip() { setPhase("active"); }
  function endTrip() { setPhase("ended"); }
  function resetTrip() {
    setPhase("preview");
    simIdxRef.current = 0;
    setSpeed(0);
    setAuo({ interval: 3000, updates: 0 });
    const selfM = markersRef.current.get("self");
    if (selfM) selfM.setLatLng([userStart.lat, userStart.lng]);
    demoRidersRef.current.forEach((r, i) => {
      const demos = makeDemoRiders(userStart.lat, userStart.lng);
      r.lat = demos[i]?.lat || userStart.lat;
      r.lng = demos[i]?.lng || userStart.lng;
      markersRef.current.get(r.userId)?.setLatLng([r.lat, r.lng]);
    });
    if (routeLineRef.current) {
      mapInstanceRef.current?.fitBounds(routeLineRef.current.getBounds(), { padding: [60, 60] });
    }
  }

  const etaTime = new Date(Date.now() + etaMinutes * 60000).toLocaleTimeString("en-IN", { hour: "numeric", minute: "2-digit", hour12: true });

  return (
    <div className="fixed inset-0 z-0">
      <div ref={mapRef} className="w-full h-full" />

      {/* ── Top Bar ── */}
      <div className="absolute top-0 left-0 right-0 z-[1000] safe-top">
        <div className="mx-3 mt-3 bg-primary rounded-2xl p-3 flex items-center justify-between shadow-lg">
          <div className="flex items-center gap-3">
            <button onClick={() => router.push("/dashboard")} className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center active:scale-95 transition-transform">
              <ArrowLeft size={20} className="text-white" />
            </button>
            <div>
              <p className="text-white font-semibold text-sm">{sessionName}</p>
              <p className="text-white/70 text-xs">
                {phase === "preview" ? "Ready to start" : phase === "active" ? `${formatDistance(distRemaining)} remaining` : "Trip completed!"}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-1.5">
            <span className={`w-2 h-2 rounded-full ${phase === "active" ? "bg-green-400 animate-pulse" : phase === "ended" ? "bg-yellow-400" : "bg-white/40"}`} />
            <span className="text-white/70 text-xs">{phase === "active" ? "Live" : phase === "ended" ? "Done" : "Idle"}</span>
          </div>
        </div>
      </div>

      {/* ── Speed Indicator (only when active) ── */}
      {phase === "active" && (
        <div className="absolute bottom-44 left-3 z-[1000]">
          <div className="w-16 h-16 bg-white rounded-full shadow-lg flex flex-col items-center justify-center border-2 border-primary">
            <span className="text-lg font-bold text-primary">{speed}</span>
            <span className="text-[8px] text-on-surface-variant font-medium">km/h</span>
          </div>
        </div>
      )}

      {/* ── Side Controls ── */}
      <div className="absolute right-3 top-1/2 -translate-y-1/2 z-[1000] flex flex-col gap-2">
        {[
          { icon: Users, label: "Riders" },
          { icon: MessageCircle, label: "Chat", action: () => router.push("/chat") },
          { icon: Crosshair, label: "Recenter", action: recenter },
          { icon: AlertTriangle, label: "Alert", danger: true },
        ].map(({ icon: Icon, label, action, danger }) => (
          <button key={label} onClick={action} className={`w-11 h-11 rounded-full shadow-lg flex items-center justify-center active:scale-90 transition-all ${danger ? "bg-alert-red text-white" : "bg-white text-primary border border-outline-variant"}`} title={label}>
            <Icon size={20} />
          </button>
        ))}
      </div>

      {/* ── Bottom Panel ── */}
      {showPanel && (
        <div className="absolute bottom-0 left-0 right-0 z-[1000] safe-bottom">
          <div className="mx-3 mb-3 bg-white rounded-2xl shadow-lg border border-outline-variant overflow-hidden">
            <div className="flex justify-center py-2">
              <div className="w-10 h-1 bg-outline-variant rounded-full" />
            </div>
            <div className="px-4 pb-4">
              {/* ── Preview: Start Trip ── */}
              {phase === "preview" && (
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-alert-red/10 flex items-center justify-center"><MapPin size={20} className="text-alert-red" /></div>
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-on-surface text-sm truncate">{sessionDest.address.split(",")[0]}</p>
                      <p className="text-xs text-on-surface-variant truncate">{sessionDest.address}</p>
                    </div>
                  </div>
                  <div className="flex gap-4 text-sm text-on-surface-variant">
                    <span className="flex items-center gap-1"><MapPin size={14} />{formatDistance(distRemaining)}</span>
                    <span>·</span>
                    <span className="flex items-center gap-1"><Clock size={14} />~{formatDuration(etaMinutes)}</span>
                    <span>·</span>
                    <span className="flex items-center gap-1"><Users size={14} />{2 + 1} riders</span>
                  </div>
                  <button onClick={startTrip} className="w-full h-12 bg-primary text-on-primary rounded-xl font-semibold flex items-center justify-center gap-2 active:scale-95 transition-transform shadow-md">
                    <Play size={18} /> Start Trip
                  </button>
                </div>
              )}

              {/* ── Active: ETA panel ── */}
              {phase === "active" && (
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-4">
                      <span className="flex items-center gap-1 font-semibold text-on-surface"><Clock size={14} />{formatDuration(etaMinutes)}</span>
                      <span className="text-on-surface-variant">·</span>
                      <span className="flex items-center gap-1 text-on-surface"><MapPin size={14} />{formatDistance(distRemaining)}</span>
                    </div>
                    <button onClick={() => setShowPanel(false)} className="p-1"><X size={16} className="text-outline" /></button>
                  </div>
                  <div className="flex items-center gap-3 text-xs text-on-surface-variant">
                    <span>{etaTime} ETA</span><span>·</span>
                    <span className="flex items-center gap-1"><Gauge size={12} />AUO: {auo.interval / 1000}s</span><span>·</span>
                    <span>{auo.updates} updates</span>
                  </div>
                  <button onClick={endTrip} className="w-full h-10 bg-alert-red text-white rounded-xl font-semibold flex items-center justify-center gap-2 active:scale-95 transition-transform text-sm">
                    <Square size={14} /> End Trip
                  </button>
                </div>
              )}

              {/* ── Ended: Summary ── */}
              {phase === "ended" && (
                <div className="space-y-3 text-center">
                  <div className="text-3xl">🏁</div>
                  <h3 className="font-bold text-primary text-lg">Trip Completed!</h3>
                  <p className="text-sm text-on-surface-variant">You&apos;ve reached {sessionDest.address.split(",")[0]}</p>
                  <div className="flex gap-3">
                    <button onClick={resetTrip} className="flex-1 h-10 bg-surface-container text-primary rounded-xl font-semibold flex items-center justify-center gap-1 active:scale-95 transition-transform text-sm">
                      <RotateCcw size={14} /> Restart
                    </button>
                    <button onClick={() => router.push("/rides/1/summary")} className="flex-1 h-10 bg-primary text-on-primary rounded-xl font-semibold flex items-center justify-center gap-1 active:scale-95 transition-transform text-sm">
                      View Summary
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ── Collapsed panel restore ── */}
      {!showPanel && phase === "active" && (
        <button onClick={() => setShowPanel(true)} className="absolute bottom-4 left-1/2 -translate-x-1/2 z-[1000] bg-primary text-white px-6 py-2 rounded-full shadow-lg text-sm font-semibold flex items-center gap-2 active:scale-95 transition-transform">
          <Clock size={14} />{formatDuration(etaMinutes)} · {formatDistance(distRemaining)}
        </button>
      )}
    </div>
  );
}
