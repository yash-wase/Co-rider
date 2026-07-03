"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { Search, MapPin, X, Navigation, Loader2 } from "lucide-react";

interface SearchResult {
  display_name: string;
  lat: string;
  lon: string;
  type: string;
  address?: {
    road?: string;
    city?: string;
    state?: string;
    country?: string;
  };
}

interface SelectedLocation {
  lat: number;
  lng: number;
  address: string;
}

interface DestinationPickerProps {
  isOpen: boolean;
  onClose: () => void;
  onSelect: (location: SelectedLocation) => void;
  initialLocation?: SelectedLocation | null;
}

// Dynamically import Leaflet to avoid SSR issues
let L: typeof import("leaflet") | null = null;

export default function DestinationPicker({
  isOpen,
  onClose,
  onSelect,
  initialLocation,
}: DestinationPickerProps) {
  const [mode, setMode] = useState<"search" | "map">("search");
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<SearchResult[]>([]);
  const [searching, setSearching] = useState(false);
  const [selectedPin, setSelectedPin] = useState<SelectedLocation | null>(
    initialLocation || null
  );
  const [reverseLoading, setReverseLoading] = useState(false);
  const [recentSearches] = useState<string[]>([
    "Gateway of India, Mumbai",
    "Lonavala, Maharashtra",
    "Alibaug Beach",
    "Mahabaleshwar",
  ]);

  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const markerRef = useRef<L.Marker | null>(null);
  const searchTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Initialize Leaflet map when switching to map mode
  useEffect(() => {
    if (mode !== "map" || !mapContainerRef.current || !isOpen) return;

    // Dynamic import of leaflet
    import("leaflet").then((leaflet) => {
      L = leaflet;
      import("leaflet/dist/leaflet.css");

      if (mapInstanceRef.current) {
        mapInstanceRef.current.invalidateSize();
        return;
      }

      const center: [number, number] = selectedPin
        ? [selectedPin.lat, selectedPin.lng]
        : [19.076, 72.8777]; // Default Mumbai

      const map = leaflet.map(mapContainerRef.current!, {
        center,
        zoom: 13,
        zoomControl: false,
      });

      leaflet
        .tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
          maxZoom: 19,
        })
        .addTo(map);

      // Add zoom control to bottom-right
      leaflet.control.zoom({ position: "bottomright" }).addTo(map);

      // If there's already a selected pin, show it
      if (selectedPin) {
        const marker = leaflet.marker([selectedPin.lat, selectedPin.lng], {
          icon: createDestIcon(leaflet),
        }).addTo(map);
        markerRef.current = marker;
      }

      // Click to select location
      map.on("click", async (e: L.LeafletMouseEvent) => {
        const { lat, lng } = e.latlng;

        // Remove old marker
        if (markerRef.current) {
          markerRef.current.remove();
        }

        // Add new marker
        const marker = leaflet.marker([lat, lng], {
          icon: createDestIcon(leaflet),
        }).addTo(map);
        markerRef.current = marker;

        // Reverse geocode
        setReverseLoading(true);
        try {
          const res = await fetch(
            `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}&zoom=18&addressdetails=1`,
            { headers: { "Accept-Language": "en" } }
          );
          const data = await res.json();
          const address = data.display_name || `${lat.toFixed(4)}, ${lng.toFixed(4)}`;
          setSelectedPin({ lat, lng, address });
        } catch {
          setSelectedPin({ lat, lng, address: `${lat.toFixed(4)}, ${lng.toFixed(4)}` });
        } finally {
          setReverseLoading(false);
        }
      });

      mapInstanceRef.current = map;

      // Fix map size after render
      setTimeout(() => map.invalidateSize(), 100);
    });

    return () => {
      // Don't destroy map on mode switch, just when closing
    };
  }, [mode, isOpen, selectedPin]);

  // Cleanup map when picker closes
  useEffect(() => {
    if (!isOpen && mapInstanceRef.current) {
      mapInstanceRef.current.remove();
      mapInstanceRef.current = null;
      markerRef.current = null;
    }
  }, [isOpen]);

  // Search with Nominatim (debounced)
  const searchPlaces = useCallback(async (searchQuery: string) => {
    if (searchQuery.length < 3) {
      setResults([]);
      return;
    }

    setSearching(true);
    try {
      const res = await fetch(
        `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(
          searchQuery
        )}&limit=8&addressdetails=1&countrycodes=in`,
        { headers: { "Accept-Language": "en" } }
      );
      const data: SearchResult[] = await res.json();
      setResults(data);
    } catch {
      setResults([]);
    } finally {
      setSearching(false);
    }
  }, []);

  function handleQueryChange(value: string) {
    setQuery(value);
    if (searchTimerRef.current) clearTimeout(searchTimerRef.current);
    searchTimerRef.current = setTimeout(() => searchPlaces(value), 400);
  }

  function selectSearchResult(result: SearchResult) {
    const loc: SelectedLocation = {
      lat: parseFloat(result.lat),
      lng: parseFloat(result.lon),
      address: result.display_name,
    };
    setSelectedPin(loc);
    // Switch to map to confirm
    setMode("map");

    // Pan map if already initialized
    setTimeout(() => {
      if (mapInstanceRef.current && L) {
        mapInstanceRef.current.setView([loc.lat, loc.lng], 15, { animate: true });
        if (markerRef.current) markerRef.current.remove();
        const marker = L.marker([loc.lat, loc.lng], {
          icon: createDestIcon(L),
        }).addTo(mapInstanceRef.current);
        markerRef.current = marker;
      }
    }, 200);
  }

  function selectRecentSearch(place: string) {
    setQuery(place);
    searchPlaces(place);
  }

  function confirmSelection() {
    if (selectedPin) {
      onSelect(selectedPin);
      onClose();
    }
  }

  function handleCurrentLocation() {
    if (!navigator.geolocation) return;
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        const lat = pos.coords.latitude;
        const lng = pos.coords.longitude;

        setReverseLoading(true);
        try {
          const res = await fetch(
            `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}&zoom=18&addressdetails=1`,
            { headers: { "Accept-Language": "en" } }
          );
          const data = await res.json();
          const loc: SelectedLocation = {
            lat,
            lng,
            address: data.display_name || `${lat.toFixed(4)}, ${lng.toFixed(4)}`,
          };
          setSelectedPin(loc);
          setMode("map");
          setTimeout(() => {
            if (mapInstanceRef.current && L) {
              mapInstanceRef.current.setView([lat, lng], 15, { animate: true });
              if (markerRef.current) markerRef.current.remove();
              const marker = L.marker([lat, lng], {
                icon: createDestIcon(L),
              }).addTo(mapInstanceRef.current);
              markerRef.current = marker;
            }
          }, 200);
        } catch {
          setSelectedPin({ lat, lng, address: `${lat.toFixed(4)}, ${lng.toFixed(4)}` });
        } finally {
          setReverseLoading(false);
        }
      },
      () => {}
    );
  }

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[2000] bg-background flex flex-col">
      {/* Header */}
      <header className="flex items-center gap-3 px-4 py-3 bg-surface border-b border-outline-variant shrink-0">
        <button
          onClick={onClose}
          className="p-2 -ml-2 hover:bg-surface-container-high rounded-full transition-colors"
        >
          <X size={20} className="text-primary" />
        </button>
        <h2 className="text-lg font-bold text-primary flex-1">
          Set Destination
        </h2>
      </header>

      {/* Mode Toggle */}
      <div className="px-4 py-3 bg-surface shrink-0">
        <div className="flex bg-surface-container rounded-xl p-1">
          <button
            onClick={() => setMode("search")}
            className={`flex-1 py-2.5 rounded-lg text-sm font-semibold transition-all flex items-center justify-center gap-2 ${
              mode === "search"
                ? "bg-primary text-on-primary shadow-sm"
                : "text-on-surface-variant hover:text-primary"
            }`}
          >
            <Search size={16} />
            Search
          </button>
          <button
            onClick={() => setMode("map")}
            className={`flex-1 py-2.5 rounded-lg text-sm font-semibold transition-all flex items-center justify-center gap-2 ${
              mode === "map"
                ? "bg-primary text-on-primary shadow-sm"
                : "text-on-surface-variant hover:text-primary"
            }`}
          >
            <MapPin size={16} />
            Select on Map
          </button>
        </div>
      </div>

      {/* Search Mode */}
      {mode === "search" && (
        <div className="flex-1 flex flex-col overflow-hidden">
          {/* Search Input */}
          <div className="px-4 py-3 shrink-0">
            <div className="relative">
              <Search
                size={18}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant"
              />
              <input
                type="text"
                value={query}
                onChange={(e) => handleQueryChange(e.target.value)}
                placeholder="Search for a place or address..."
                autoFocus
                className="w-full h-12 pl-10 pr-4 rounded-xl border border-outline-variant bg-surface text-on-surface placeholder:text-on-surface-variant/50 focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition-all"
              />
              {query && (
                <button
                  onClick={() => {
                    setQuery("");
                    setResults([]);
                  }}
                  className="absolute right-3 top-1/2 -translate-y-1/2"
                >
                  <X size={16} className="text-on-surface-variant" />
                </button>
              )}
            </div>
          </div>

          {/* Use Current Location */}
          <button
            onClick={handleCurrentLocation}
            className="mx-4 mb-2 flex items-center gap-3 p-3 rounded-xl bg-primary-container/10 hover:bg-primary-container/20 transition-colors"
          >
            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
              <Navigation size={18} className="text-primary" />
            </div>
            <div className="text-left">
              <p className="font-semibold text-primary text-sm">
                Use Current Location
              </p>
              <p className="text-xs text-on-surface-variant">
                Set your current position as destination
              </p>
            </div>
          </button>

          {/* Results / Recent */}
          <div className="flex-1 overflow-y-auto px-4">
            {searching && (
              <div className="flex items-center justify-center py-8">
                <Loader2 size={24} className="text-primary animate-spin" />
              </div>
            )}

            {!searching && results.length > 0 && (
              <div className="space-y-1">
                {results.map((result, i) => (
                  <button
                    key={i}
                    onClick={() => selectSearchResult(result)}
                    className="w-full flex items-start gap-3 p-3 rounded-xl hover:bg-surface-container-low transition-colors text-left"
                  >
                    <MapPin
                      size={18}
                      className="text-primary mt-0.5 shrink-0"
                    />
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-on-surface truncate">
                        {result.display_name.split(",")[0]}
                      </p>
                      <p className="text-xs text-on-surface-variant truncate">
                        {result.display_name}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            )}

            {!searching && results.length === 0 && query.length < 3 && (
              <div className="space-y-3">
                <p className="text-xs font-semibold text-on-surface-variant uppercase tracking-wider">
                  Recent Searches
                </p>
                {recentSearches.map((place) => (
                  <button
                    key={place}
                    onClick={() => selectRecentSearch(place)}
                    className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-surface-container-low transition-colors text-left"
                  >
                    <MapPin size={16} className="text-on-surface-variant shrink-0" />
                    <span className="text-sm text-on-surface">{place}</span>
                  </button>
                ))}
              </div>
            )}

            {!searching && results.length === 0 && query.length >= 3 && (
              <div className="text-center py-8">
                <p className="text-on-surface-variant">No results found</p>
                <p className="text-xs text-on-surface-variant mt-1">
                  Try a different search term or select on map
                </p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Map Mode */}
      {mode === "map" && (
        <div className="flex-1 relative">
          <div ref={mapContainerRef} className="w-full h-full" />

          {/* Center pin hint */}
          <div className="absolute top-4 left-1/2 -translate-x-1/2 z-[1000] bg-white/90 backdrop-blur-sm px-4 py-2 rounded-full shadow-lg border border-outline-variant">
            <p className="text-xs font-medium text-on-surface">
              Tap on the map to select destination
            </p>
          </div>

          {/* Current location button */}
          <button
            onClick={handleCurrentLocation}
            className="absolute bottom-28 right-4 z-[1000] w-12 h-12 bg-white rounded-full shadow-lg border border-outline-variant flex items-center justify-center active:scale-90 transition-transform"
          >
            <Navigation size={20} className="text-primary" />
          </button>
        </div>
      )}

      {/* Selected Location Bar */}
      {selectedPin && (
        <div className="px-4 py-3 bg-surface border-t border-outline-variant shrink-0 safe-bottom">
          <div className="flex items-start gap-3 mb-3">
            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
              <MapPin size={18} className="text-primary" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="font-semibold text-primary text-sm truncate">
                {selectedPin.address.split(",")[0]}
              </p>
              <p className="text-xs text-on-surface-variant truncate">
                {selectedPin.address}
              </p>
              {reverseLoading && (
                <p className="text-xs text-primary mt-0.5 flex items-center gap-1">
                  <Loader2 size={12} className="animate-spin" /> Getting
                  address...
                </p>
              )}
            </div>
            <button
              onClick={() => {
                setSelectedPin(null);
                if (markerRef.current) markerRef.current.remove();
              }}
              className="p-1.5 hover:bg-surface-container-high rounded-full"
            >
              <X size={14} className="text-on-surface-variant" />
            </button>
          </div>
          <button
            onClick={confirmSelection}
            disabled={reverseLoading}
            className="w-full h-12 bg-primary text-on-primary rounded-xl font-semibold active:scale-95 transition-transform disabled:opacity-50"
          >
            Confirm Destination
          </button>
        </div>
      )}
    </div>
  );
}

function createDestIcon(leaflet: typeof import("leaflet")) {
  return leaflet.divIcon({
    className: "dest-marker",
    html: `<div style="width:36px;height:36px;border-radius:50%;background:#E53935;border:3px solid white;display:flex;align-items:center;justify-content:center;box-shadow:0 2px 12px rgba(0,0,0,0.3);">
      <svg width="18" height="18" viewBox="0 0 24 24" fill="white"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/></svg>
    </div>`,
    iconSize: [36, 36],
    iconAnchor: [18, 18],
  });
}
