import { create } from "zustand";
import {
  StateStorage,
  createJSONStorage,
  persist,
} from "zustand/middleware";

type MaterialCounts = {
  owned: number;
  needed: number;
};

type MaterialState = {
  materialCounts: Record<string, MaterialCounts>;
  rarityFilter: "all" | "common" | "uncommon" | "rare";
  hasHydrated: boolean;
  setHasHydrated: (hasHydrated: boolean) => void;
  setMaterialCount: (
    name: string,
    field: keyof MaterialCounts,
    value: number,
  ) => void;
  setRarityFilter: (rarity: MaterialState["rarityFilter"]) => void;
};

const coerceCount = (value: number) => {
  if (!Number.isFinite(value)) return 0;
  return Math.max(0, Math.round(value));
};

const fallbackStorage: StateStorage = {
  getItem: () => null,
  setItem: () => {},
  removeItem: () => {},
};

export const useMaterialStore = create<MaterialState>()(
  persist(
    (set) => ({
      materialCounts: {},
      rarityFilter: "all",
      hasHydrated: false,
      setHasHydrated: (hasHydrated) => set({ hasHydrated }),
      setMaterialCount: (name, field, value) =>
        set((state) => {
          const current = state.materialCounts[name] ?? {
            owned: 0,
            needed: 0,
          };
          return {
            materialCounts: {
              ...state.materialCounts,
              [name]: {
                ...current,
                [field]: coerceCount(value),
              },
            },
          };
        }),
      setRarityFilter: (rarity) => set({ rarityFilter: rarity }),
    }),
    {
      name: "hero-atlas-materials",
      version: 2,
      storage: createJSONStorage(() =>
        typeof window !== "undefined" ? localStorage : fallbackStorage,
      ),
      partialize: (state) => ({
        materialCounts: state.materialCounts,
        rarityFilter: state.rarityFilter,
      }),
      onRehydrateStorage: () => (state) => state?.setHasHydrated(true),
    },
  ),
);
