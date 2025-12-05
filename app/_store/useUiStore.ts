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
  advancedFiltersEnabled: boolean;
  hasHydrated: boolean;
  setHasHydrated: (hasHydrated: boolean) => void;
  setFilter: (filter: Filter) => void;
  toggleRewardFilter: (rewardName: string) => void;
  clearRewardFilters: () => void;
  toggleAdvancedFilters: () => void;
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
      advancedFiltersEnabled: true,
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
      toggleAdvancedFilters: () =>
        set((state) => {
          const nextEnabled = !state.advancedFiltersEnabled;
          return {
            advancedFiltersEnabled: nextEnabled,
            rewardFilters: nextEnabled ? state.rewardFilters : [],
          };
        }),
    }),
    {
      name: "hero-atlas-ui",
      version: 5,
      storage: createJSONStorage(() =>
        typeof window !== "undefined" ? localStorage : fallbackStorage,
      ),
      partialize: (state) => ({
        filter: state.filter,
        rewardFilters: state.rewardFilters,
        advancedFiltersEnabled: state.advancedFiltersEnabled,
      }),
      onRehydrateStorage: () => (state) => state?.setHasHydrated(true),
      migrate: (persistedState: unknown) => {
        if (!persistedState) return persistedState;
        const state = persistedState as Partial<UiState>;
        const rewardFilters = Array.isArray(state?.rewardFilters)
          ? state.rewardFilters
          : [];
        const validFilters: Filter[] = ["all", "completed", "pending"];
        const filter =
          state?.filter && validFilters.includes(state.filter)
            ? state.filter
            : "all";
        const advancedFiltersEnabled =
          typeof state?.advancedFiltersEnabled === "boolean"
            ? state.advancedFiltersEnabled
            : true;
        return {
          filter,
          rewardFilters: advancedFiltersEnabled ? rewardFilters : [],
          advancedFiltersEnabled,
        };
      },
    },
  ),
);
