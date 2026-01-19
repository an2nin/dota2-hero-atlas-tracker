'use client';

import { useMemo, useState } from "react";
import Link from "next/link";

import { HeroControls } from "./_components/HeroControls";
import { HeroGrid } from "./_components/HeroGrid";
import { HeroHeader } from "./_components/HeroHeader";
import { HeroLoading } from "./_components/HeroLoading";
import { getMaterialRarity, type MaterialRarity } from "./_constants/materials";
import { useHeroStore } from "./_store/useHeroStore";
import { useUiStore } from "./_store/useUiStore";
import { Github, Package } from "lucide-react";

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
            <div className="flex flex-wrap justify-end gap-3">
              <Link
                href="/materials"
                className="inline-flex items-center gap-2 self-start rounded-full border border-emerald-200/80 bg-emerald-50 px-3.5 py-2 text-sm font-semibold text-emerald-800 shadow-sm transition hover:-translate-y-0.5 hover:bg-emerald-100 hover:shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-500 dark:border-emerald-700/50 dark:bg-emerald-950/50 dark:text-emerald-100 dark:hover:bg-emerald-900"
              >
                <Package className="h-4 w-4" aria-hidden />
                Materials tracker
              </Link>
              <a
                href="https://github.com/an2nin/dota2-hero-atlas-tracker"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 self-start rounded-full border border-zinc-200/80 bg-white/70 px-3.5 py-2 text-sm font-semibold text-zinc-900 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-500 dark:border-zinc-700/50 dark:bg-zinc-900 dark:text-zinc-100"
              >
                <Github className="h-4 w-4" aria-hidden />
                Star on GitHub
              </a>
            </div>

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
