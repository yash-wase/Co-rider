import { create } from "zustand";
import type { ConnectionStatus } from "@/types";

interface SocketState {
  status: ConnectionStatus;
  socketId: string | null;
  reconnectAttempts: number;
  setStatus: (status: ConnectionStatus) => void;
  setSocketId: (id: string | null) => void;
  incrementReconnect: () => void;
  resetReconnect: () => void;
}

export const useSocketStore = create<SocketState>((set) => ({
  status: "disconnected",
  socketId: null,
  reconnectAttempts: 0,
  setStatus: (status) => set({ status }),
  setSocketId: (socketId) => set({ socketId }),
  incrementReconnect: () =>
    set((s) => ({ reconnectAttempts: s.reconnectAttempts + 1 })),
  resetReconnect: () => set({ reconnectAttempts: 0 }),
}));
