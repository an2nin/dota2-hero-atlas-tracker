'use client';

import { useMemo, useState } from "react";

import { HeroControls } from "./_components/HeroControls";
import { HeroGrid } from "./_components/HeroGrid";
import { HeroHeader } from "./_components/HeroHeader";
import { HeroLoading } from "./_components/HeroLoading";
import { getMaterialRarity, type MaterialRarity } from "./_constants/materials";
import { useHeroStore } from "./_store/useHeroStore";
import { useUiStore } from "./_store/useUiStore";

export default function Home() {
  const [search, setSearch] = useState("");

  const heroStore = useHeroStore(state => state);
  const uiStore = useUiStore(state => state);

  const { heroes, completedIds, toggleCompletion, resetProgress, hasHydrated: heroHasHydrated } = heroStore;
  const {
    filter,
    rewardFilters,
    advancedFiltersEnabled,
    setFilter,
    toggleRewardFilter,
    clearRewardFilters,
    toggleAdvancedFilters,
    hasHydrated: uiHasHydrated,
  } = uiStore;

  const hydrated = heroHasHydrated && uiHasHydrated;

  const completedCount = useMemo(
    () =>
      heroes.reduce(
        (count, hero) => count + (completedIds[hero.id] ? 1 : 0),
        0,
      ),
    [heroes, completedIds],
  );

  const completionPercent = useMemo(() => {
    if (!heroes.length) return 0;
    return Math.round((completedCount / heroes.length) * 100);
  }, [completedCount, heroes.length]);

  const rewardOptions = useMemo(() => {
    const map = new Map<string, string>();
    heroes.forEach((hero) => {
      hero.rewards.forEach((reward) => {
        if (!map.has(reward.name)) {
          map.set(reward.name, reward.image);
        }
      });
    });
    return Array.from(map.entries())
      .map(([name, image]) => ({ name, image, rarity: getMaterialRarity(name) }))
      .sort((a, b) => {
        const order: Record<MaterialRarity, number> = { common: 0, uncommon: 1, rare: 2 };
        if (order[a.rarity] !== order[b.rarity]) return order[a.rarity] - order[b.rarity];
        return a.name.localeCompare(b.name);
      });
  }, [heroes]);

  const filteredHeroes = useMemo(() => {
    const needle = search.trim().toLowerCase();
    return heroes.filter((hero) => {
      const matchesStatus =
        filter === "completed"
          ? completedIds[hero.id]
          : filter === "pending"
            ? !completedIds[hero.id]
            : true;
      const matchesText =
        !needle ||
        hero.name.toLowerCase().includes(needle) ||
        hero.id.includes(needle);
      const matchesRewards =
        rewardFilters.length === 0 ||
        rewardFilters.every((reward) =>
          hero.rewards.some((heroReward) => heroReward.name === reward),
        );
      return matchesStatus && matchesText && matchesRewards;
    });
  }, [heroes, completedIds, filter, rewardFilters, search]);

  return (
    <div className="min-h-screen bg-zinc-50 px-6 py-12 text-zinc-900 dark:bg-black dark:text-zinc-50">
      <main className="mx-auto flex w-full max-w-5xl flex-col gap-8">
        {hydrated ? (
          <>
            <HeroHeader
              completedCount={completedCount}
              totalHeroes={heroes.length}
              completionPercent={completionPercent}
              onReset={resetProgress}
            />

            <HeroControls
              filter={filter}
              search={search}
              selectedRewards={rewardFilters}
              advancedFiltersEnabled={advancedFiltersEnabled}
              availableRewards={rewardOptions}
              onSearchChange={setSearch}
              onSetFilter={setFilter}
              onToggleReward={toggleRewardFilter}
              onClearRewards={clearRewardFilters}
              onToggleAdvancedFilters={toggleAdvancedFilters}
            />

            <HeroGrid
              heroes={filteredHeroes}
              completedIds={completedIds}
              onToggle={toggleCompletion}
            />
          </>
        ) : <HeroLoading />}
      </main>
    </div>
  );
}
