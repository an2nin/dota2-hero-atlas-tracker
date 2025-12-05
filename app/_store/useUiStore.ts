import { create } from "zustand";
import {
  StateStorage,
  createJSONStorage,
  persist,
} from "zustand/middleware";

export type Filter = "all" | "completed" | "pending";
export type ViewMode = "basic" | "detailed";

type UiState = {
  filter: Filter;
  viewMode: ViewMode;
  hasHydrated: boolean;
  setHasHydrated: (hasHydrated: boolean) => void;
  setFilter: (filter: Filter) => void;
  setViewMode: (view: ViewMode) => void;
};

const fallbackStorage: StateStorage = {
  getItem: () => null,
  setItem: () => {},
  removeItem: () => {},
};

export const useUiStore = create<UiState>()(
  persist(
    (set) => ({
      filter: "all",
      viewMode: "basic",
      hasHydrated: false,
      setHasHydrated: (hasHydrated) => set({ hasHydrated }),
      setFilter: (filter) => set({ filter }),
      setViewMode: (viewMode) => set({ viewMode }),
    }),
    {
      name: "hero-atlas-ui",
      version: 2,
      storage: createJSONStorage(() =>
        typeof window !== "undefined" ? localStorage : fallbackStorage,
      ),
      partialize: (state) => ({ filter: state.filter, viewMode: state.viewMode }),
      onRehydrateStorage: () => (state) => state?.setHasHydrated(true),
      migrate: (state) => {
        if (!state) return state;
        const viewMode =
          state.viewMode === "list"
            ? "detailed"
            : state.viewMode === "grid"
              ? "basic"
              : state.viewMode;
        return { ...state, viewMode };
      },
    },
  ),
);
