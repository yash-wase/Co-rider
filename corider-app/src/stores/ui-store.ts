import { create } from "zustand";

interface UIState {
  isMobileNavVisible: boolean;
  isBottomSheetOpen: boolean;
  bottomSheetContent: string | null;
  activeModal: string | null;
  sidebarOpen: boolean;
  setMobileNavVisible: (v: boolean) => void;
  openBottomSheet: (content: string) => void;
  closeBottomSheet: () => void;
  openModal: (modal: string) => void;
  closeModal: () => void;
  toggleSidebar: () => void;
}

export const useUIStore = create<UIState>((set) => ({
  isMobileNavVisible: true,
  isBottomSheetOpen: false,
  bottomSheetContent: null,
  activeModal: null,
  sidebarOpen: false,
  setMobileNavVisible: (v) => set({ isMobileNavVisible: v }),
  openBottomSheet: (content) =>
    set({ isBottomSheetOpen: true, bottomSheetContent: content }),
  closeBottomSheet: () =>
    set({ isBottomSheetOpen: false, bottomSheetContent: null }),
  openModal: (modal) => set({ activeModal: modal }),
  closeModal: () => set({ activeModal: null }),
  toggleSidebar: () => set((s) => ({ sidebarOpen: !s.sidebarOpen })),
}));
