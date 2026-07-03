import { create } from "zustand";
import type { RiderLocation, MapViewState, AUOConfig } from "@/types";

interface MapState {
  riderLocations: Map<string, RiderLocation>;
  myLocation: RiderLocation | null;
  viewState: MapViewState;
  auo: AUOConfig;
  updateRiderLocation: (loc: RiderLocation) => void;
  removeRider: (userId: string) => void;
  setMyLocation: (loc: RiderLocation | null) => void;
  setViewState: (vs: Partial<MapViewState>) => void;
  setFollowUser: (userId: string | null) => void;
  updateAUO: (config: Partial<AUOConfig>) => void;
  clearLocations: () => void;
}

const DEFAULT_AUO: AUOConfig = {
  minInterval: 2000,
  maxInterval: 30000,
  currentInterval: 3000,
  speedThreshold: 5,       // km/h — below this, reduce frequency
  displacementThreshold: 5, // meters
};

export const useMapStore = create<MapState>((set) => ({
  riderLocations: new Map(),
  myLocation: null,
  viewState: {
    center: [19.076, 72.8777], // Mumbai default
    zoom: 14,
    followUserId: null,
    locked: false,
  },
  auo: DEFAULT_AUO,
  updateRiderLocation: (loc) =>
    set((s) => {
      const updated = new Map(s.riderLocations);
      updated.set(loc.userId, loc);
      return { riderLocations: updated };
    }),
  removeRider: (userId) =>
    set((s) => {
      const updated = new Map(s.riderLocations);
      updated.delete(userId);
      return { riderLocations: updated };
    }),
  setMyLocation: (loc) => set({ myLocation: loc }),
  setViewState: (vs) =>
    set((s) => ({ viewState: { ...s.viewState, ...vs } })),
  setFollowUser: (userId) =>
    set((s) => ({
      viewState: { ...s.viewState, followUserId: userId },
    })),
  updateAUO: (config) =>
    set((s) => ({ auo: { ...s.auo, ...config } })),
  clearLocations: () =>
    set({ riderLocations: new Map(), myLocation: null }),
}));
