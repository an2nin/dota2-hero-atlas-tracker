'use client';

import { useEffect, useMemo, useState } from "react";

import { HeroControls } from "./_components/HeroControls";
import { HeroGrid } from "./_components/HeroGrid";
import { HeroHeader } from "./_components/HeroHeader";
import { HeroList } from "./_components/HeroList";
import { HeroLoading } from "./_components/HeroLoading";
import { useHeroStore } from "./_store/useHeroStore";
import { useUiStore } from "./_store/useUiStore";

export default function Home() {
  const [search, setSearch] = useState("");
  const [hydrated, setHydrated] = useState(
    () =>
      useHeroStore.persist.hasHydrated() && useUiStore.persist.hasHydrated(),
  );

  const heroes = useHeroStore((state) => state.heroes);
  const completedIds = useHeroStore((state) => state.completedIds);
  const toggleCompletion = useHeroStore((state) => state.toggleCompletion);
  const resetProgress = useHeroStore((state) => state.resetProgress);

  const filter = useUiStore((state) => state.filter);
  const viewMode = useUiStore((state) => state.viewMode);
  const setFilter = useUiStore((state) => state.setFilter);
  const setViewMode = useUiStore((state) => state.setViewMode);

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
      return matchesStatus && matchesText;
    });
  }, [heroes, completedIds, filter, search]);

  return (
    <div className="min-h-screen bg-zinc-50 px-6 py-12 text-zinc-900 dark:bg-black dark:text-zinc-50">
      <main className="mx-auto flex w-full max-w-5xl flex-col gap-8">
        <HeroHeader
          completedCount={completedCount}
          totalHeroes={heroes.length}
          completionPercent={completionPercent}
          onReset={resetProgress}
        />

        <HeroControls
          filter={filter}
          viewMode={viewMode}
          search={search}
          onSearchChange={setSearch}
          onSetFilter={setFilter}
          onSetViewMode={setViewMode}
        />

        {!hydrated && <HeroLoading />}

        {hydrated && viewMode === "grid" ? (
          <HeroGrid
            heroes={filteredHeroes}
            completedIds={completedIds}
            onToggle={toggleCompletion}
          />
        ) : hydrated ? (
          <HeroList
            heroes={filteredHeroes}
            completedIds={completedIds}
            onToggle={toggleCompletion}
          />
        ) : null}
      </main>
    </div>
  );
}
