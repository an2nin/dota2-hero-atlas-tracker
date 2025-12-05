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
  rewardFilters: string[];
  viewMode: ViewMode;
  hasHydrated: boolean;
  setHasHydrated: (hasHydrated: boolean) => void;
  setFilter: (filter: Filter) => void;
  toggleRewardFilter: (rewardName: string) => void;
  clearRewardFilters: () => void;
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
      rewardFilters: [],
      viewMode: "basic",
      hasHydrated: false,
      setHasHydrated: (hasHydrated) => set({ hasHydrated }),
      setFilter: (filter) => set({ filter }),
      toggleRewardFilter: (rewardName) =>
        set((state) => {
          const hasReward = state.rewardFilters.includes(rewardName);
          return {
            rewardFilters: hasReward
              ? state.rewardFilters.filter((reward) => reward !== rewardName)
              : [...state.rewardFilters, rewardName],
          };
        }),
      clearRewardFilters: () => set({ rewardFilters: [] }),
      setViewMode: (viewMode) => set({ viewMode }),
    }),
    {
      name: "hero-atlas-ui",
      version: 3,
      storage: createJSONStorage(() =>
        typeof window !== "undefined" ? localStorage : fallbackStorage,
      ),
      partialize: (state) => ({
        filter: state.filter,
        viewMode: state.viewMode,
        rewardFilters: state.rewardFilters,
      }),
      onRehydrateStorage: () => (state) => state?.setHasHydrated(true),
      migrate: (state) => {
        if (!state) return state;
        const viewMode =
          state.viewMode === "list"
            ? "detailed"
            : state.viewMode === "grid"
              ? "basic"
              : state.viewMode;
        const rewardFilters =
          state.rewardFilters && Array.isArray(state.rewardFilters)
            ? state.rewardFilters
            : [];
        return { ...state, viewMode, rewardFilters };
      },
    },
  ),
);
