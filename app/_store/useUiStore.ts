import { create } from "zustand";
import {
  StateStorage,
  createJSONStorage,
  persist,
} from "zustand/middleware";

export type Filter = "all" | "completed" | "pending";

type UiState = {
  filter: Filter;
  rewardFilters: string[];
  hasHydrated: boolean;
  setHasHydrated: (hasHydrated: boolean) => void;
  setFilter: (filter: Filter) => void;
  toggleRewardFilter: (rewardName: string) => void;
  clearRewardFilters: () => void;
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
    }),
    {
      name: "hero-atlas-ui",
      version: 4,
      storage: createJSONStorage(() =>
        typeof window !== "undefined" ? localStorage : fallbackStorage,
      ),
      partialize: (state) => ({
        filter: state.filter,
        rewardFilters: state.rewardFilters,
      }),
      onRehydrateStorage: () => (state) => state?.setHasHydrated(true),
      migrate: (state) => {
        if (!state) return state;
        const rewardFilters = Array.isArray(state.rewardFilters)
          ? state.rewardFilters
          : [];
        const validFilters: Filter[] = ["all", "completed", "pending"];
        const filter = validFilters.includes(state.filter as Filter)
          ? (state.filter as Filter)
          : "all";
        return { filter, rewardFilters };
      },
    },
  ),
);
