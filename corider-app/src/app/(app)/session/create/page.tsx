"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import dynamic from "next/dynamic";
import { ArrowLeft, MapPin, X } from "lucide-react";
import { Button, Input, Select } from "@/components/ui";
import { generateSessionCode } from "@/lib/utils";

// Dynamic import to avoid SSR issues with Leaflet inside DestinationPicker
const DestinationPicker = dynamic(
  () => import("@/components/destination-picker/destination-picker"),
  { ssr: false }
);

interface SelectedLocation {
  lat: number;
  lng: number;
  address: string;
}

export default function CreateSessionPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [type, setType] = useState("casual");
  const [maxMembers, setMaxMembers] = useState("10");
  const [duration, setDuration] = useState("2");
  const [destination, setDestination] = useState<SelectedLocation | null>(null);
  const [showPicker, setShowPicker] = useState(false);

  // Get current user from localStorage
  const [user, setUser] = useState<{ id: string; name: string } | null>(null);
  useEffect(() => {
    try {
      const stored = localStorage.getItem("cr_user");
      if (stored) setUser(JSON.parse(stored));
    } catch {}
  }, []);

  function handleCreate(e: React.FormEvent) {
    e.preventDefault();
    const code = generateSessionCode();
    const session = {
      id: `session-${Date.now()}`,
      code,
      name: name || "Weekend Ride",
      type,
      maxMembers: parseInt(maxMembers),
      durationHours: parseInt(duration),
      status: "active",
      startedAt: new Date().toISOString(),
      leaderId: user?.id || "user-1",
      destination,
      members: [
        {
          userId: user?.id || "user-1",
          name: user?.name || "Leader",
          role: "leader",
          joinedAt: new Date().toISOString(),
        },
      ],
    };
    localStorage.setItem("cr_active_session", JSON.stringify(session));
    router.push(`/ride/${code}`);
  }

  return (
    <>
      <div className="px-4 md:px-6 max-w-lg mx-auto py-4 space-y-6">
        <div className="flex items-center gap-3">
          <Link
            href="/dashboard"
            className="p-2 -ml-2 hover:bg-surface-container-high rounded-full transition-colors"
          >
            <ArrowLeft size={20} className="text-primary" />
          </Link>
          <h1 className="text-xl font-bold text-primary">Create Session</h1>
        </div>

        <form onSubmit={handleCreate} className="space-y-5">
          <Input
            label="Session Name"
            placeholder="Weekend Ride"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />

          {/* Destination */}
          <div className="space-y-1.5">
            <label className="text-sm font-medium text-on-surface">
              Set Destination
            </label>

            {destination ? (
              <div className="flex items-center gap-3 p-3 rounded-xl border border-primary bg-primary-container/5">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                  <MapPin size={18} className="text-primary" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-primary truncate">
                    {destination.address.split(",")[0]}
                  </p>
                  <p className="text-xs text-on-surface-variant truncate">
                    {destination.address}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setDestination(null)}
                  className="p-1.5 hover:bg-surface-container-high rounded-full"
                >
                  <X size={14} className="text-on-surface-variant" />
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setShowPicker(true)}
                className="w-full h-12 px-4 rounded-xl border border-outline-variant bg-surface text-on-surface-variant flex items-center gap-2 hover:bg-surface-container-low hover:border-primary transition-colors"
              >
                <MapPin size={18} />
                Search or Select on Map
              </button>
            )}
          </div>

          {/* Session Type */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-on-surface">
              Session Type
            </label>
            <div className="flex gap-3">
              {[
                { value: "casual", icon: "🏍️", label: "Casual" },
                { value: "adventure", icon: "🏔️", label: "Adventure" },
                { value: "touring", icon: "🗺️", label: "Touring" },
              ].map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => setType(opt.value)}
                  className={`flex-1 py-3 rounded-xl border text-sm font-medium transition-all ${
                    type === opt.value
                      ? "border-primary bg-primary-container/10 text-primary"
                      : "border-outline-variant text-on-surface-variant hover:bg-surface-container-low"
                  }`}
                >
                  {opt.icon} {opt.label}
                </button>
              ))}
            </div>
          </div>

          <Select
            label="Max Members"
            value={maxMembers}
            onChange={(e) => setMaxMembers(e.target.value)}
            options={[
              { value: "5", label: "5" },
              { value: "10", label: "10" },
              { value: "15", label: "15" },
              { value: "25", label: "25" },
              { value: "50", label: "50" },
            ]}
          />

          <Select
            label="Session Duration"
            value={duration}
            onChange={(e) => setDuration(e.target.value)}
            options={[
              { value: "1", label: "1 Hour" },
              { value: "2", label: "2 Hours" },
              { value: "4", label: "4 Hours" },
              { value: "7", label: "7 Hours" },
            ]}
          />

          <Button type="submit" fullWidth size="lg">
            Create Session
          </Button>
        </form>
      </div>

      {/* Destination Picker (fullscreen overlay) */}
      <DestinationPicker
        isOpen={showPicker}
        onClose={() => setShowPicker(false)}
        onSelect={(loc) => setDestination(loc)}
        initialLocation={destination}
      />
    </>
  );
}
