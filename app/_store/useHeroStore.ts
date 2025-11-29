import { create } from "zustand";
import {
  StateStorage,
  createJSONStorage,
  persist,
} from "zustand/middleware";

import { heroes as defaultHeroes, type Hero } from "../_constants/heroes";

type HeroState = {
  heroes: Hero[];
  completedIds: Record<string, boolean>;
  hasHydrated: boolean;
  setHasHydrated: (hasHydrated: boolean) => void;
  toggleCompletion: (id: string) => void;
  resetProgress: () => void;
};

const fallbackStorage: StateStorage = {
  getItem: () => null,
  setItem: () => {},
  removeItem: () => {},
};

export const useHeroStore = create<HeroState>()(
  persist(
    (set, get) => ({
      heroes: defaultHeroes,
      completedIds: {},
      hasHydrated: false,
      setHasHydrated: (hasHydrated) => set({ hasHydrated }),
      toggleCompletion: (id) => {
        const currentlyCompleted = get().completedIds[id] ?? false;
        set((state) => ({
          completedIds: {
            ...state.completedIds,
            [id]: !currentlyCompleted,
          },
        }));
      },
      resetProgress: () => set({ completedIds: {} }),
    }),
    {
      name: "hero-atlas-tracker",
      version: 2,
      storage: createJSONStorage(() =>
        typeof window !== "undefined" ? localStorage : fallbackStorage,
      ),
      partialize: (state) => ({ completedIds: state.completedIds }),
      onRehydrateStorage: () => (state) => state?.setHasHydrated(true),
    },
  ),
);
