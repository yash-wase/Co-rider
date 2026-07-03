import { create } from "zustand";
import type { RideSession, SessionMember, Destination } from "@/types";

interface SessionState {
  activeSession: RideSession | null;
  members: SessionMember[];
  isInSession: boolean;
  setActiveSession: (session: RideSession | null) => void;
  addMember: (member: SessionMember) => void;
  removeMember: (userId: string) => void;
  updateDestination: (destination: Destination) => void;
  endSession: () => void;
  clearSession: () => void;
}

export const useSessionStore = create<SessionState>((set) => ({
  activeSession: null,
  members: [],
  isInSession: false,
  setActiveSession: (session) =>
    set({
      activeSession: session,
      members: session?.members ?? [],
      isInSession: !!session,
    }),
  addMember: (member) =>
    set((s) => ({ members: [...s.members, member] })),
  removeMember: (userId) =>
    set((s) => ({
      members: s.members.filter((m) => m.userId !== userId),
    })),
  updateDestination: (destination) =>
    set((s) => ({
      activeSession: s.activeSession
        ? { ...s.activeSession, destination }
        : null,
    })),
  endSession: () =>
    set((s) => ({
      activeSession: s.activeSession
        ? { ...s.activeSession, status: "ended" }
        : null,
      isInSession: false,
    })),
  clearSession: () =>
    set({ activeSession: null, members: [], isInSession: false }),
}));
