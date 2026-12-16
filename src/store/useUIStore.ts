// UI-only state: view mode and the error dialog (NoticeDialog).
import { create } from "zustand";
import { type UIState, type UIActions } from "../types/ui-state";

export const useUIStore = create<UIState & UIActions>()((set) => ({
  notice: null,
  showNotice: (notice) => set({ notice }),
  closeNotice: () => set({ notice: null }),
}));
