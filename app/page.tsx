'use client';

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";

import { useHeroStore } from "./_store/useHeroStore";
import { Filter, ViewMode, useUiStore } from "./_store/useUiStore";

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
        !needle || hero.name.toLowerCase().includes(needle) || hero.id.includes(needle);
      return matchesStatus && matchesText;
    });
  }, [heroes, completedIds, filter, search]);

  return (
    <div className="min-h-screen bg-zinc-50 px-6 py-12 text-zinc-900 dark:bg-black dark:text-zinc-50">
      <main className="mx-auto flex w-full max-w-5xl flex-col gap-8">
        <header className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-emerald-600">
              Dota 2 Event Tracker
            </p>
            <h1 className="text-4xl font-semibold tracking-tight">
              Hero Atlas Progress
            </h1>
            <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
              Mark each hero as completed as you clear event objectives. Data is
              stored locally and persists across reloads.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <div className="rounded-full bg-emerald-100 px-4 py-2 text-sm font-medium text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-100">
              {completedCount} / {heroes.length} complete
              <span className="ml-2 text-xs text-emerald-700 dark:text-emerald-200">
                {completionPercent}% ready
              </span>
            </div>
            <button
              type="button"
              onClick={resetProgress}
              className="rounded-full border border-zinc-300 px-4 py-2 text-sm font-medium text-zinc-700 transition hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-100 dark:hover:bg-zinc-800"
            >
              Reset progress
            </button>
          </div>
        </header>

        <section className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-2">
            {(["all", "completed", "pending"] as Filter[]).map((key) => {
              const isActive = filter === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setFilter(key)}
                  className={`rounded-full border px-4 py-2 text-sm font-medium transition ${isActive
                      ? "border-emerald-600 bg-emerald-50 text-emerald-800 dark:border-emerald-400 dark:bg-emerald-950/60 dark:text-emerald-100"
                      : "border-zinc-200 text-zinc-700 hover:border-emerald-400 hover:text-emerald-800 dark:border-zinc-700 dark:text-zinc-200 dark:hover:text-emerald-100"
                    }`}
                >
                  {key === "all" && "All heroes"}
                  {key === "completed" && "Completed"}
                  {key === "pending" && "Pending"}
                </button>
              );
            })}
          </div>
          <div className="flex items-center gap-2">
            <label className="sr-only" htmlFor="hero-search">
              Search heroes
            </label>
            <input
              id="hero-search"
              type="search"
              placeholder="Search heroes"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="h-10 rounded-lg border border-zinc-300 bg-white px-3 text-sm text-zinc-900 shadow-inner transition focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100"
            />
            {(["grid", "list"] as ViewMode[]).map((mode) => {
              const active = viewMode === mode;
              return (
                <button
                  key={mode}
                  type="button"
                  onClick={() => setViewMode(mode)}
                  className={`rounded-full border px-3 py-2 text-xs font-semibold uppercase tracking-wide transition ${active
                      ? "border-emerald-600 bg-emerald-50 text-emerald-800 dark:border-emerald-400 dark:bg-emerald-950/60 dark:text-emerald-100"
                      : "border-zinc-200 text-zinc-700 hover:border-emerald-400 hover:text-emerald-800 dark:border-zinc-700 dark:text-zinc-200 dark:hover:text-emerald-100"
                    }`}
                >
                  <span className="sr-only">
                    {mode === "grid" ? "Grid view" : "List view"}
                  </span>
                  {mode === "grid" ? (
                    <svg
                      aria-hidden="true"
                      className="h-4 w-4"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                    >
                      <rect x="4" y="4" width="7" height="7" rx="1" />
                      <rect x="13" y="4" width="7" height="7" rx="1" />
                      <rect x="4" y="13" width="7" height="7" rx="1" />
                      <rect x="13" y="13" width="7" height="7" rx="1" />
                    </svg>
                  ) : (
                    <svg
                      aria-hidden="true"
                      className="h-4 w-4"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                    >
                      <rect x="4" y="6" width="16" height="2.6" rx="1" />
                      <rect x="4" y="11" width="16" height="2.6" rx="1" />
                      <rect x="4" y="16" width="16" height="2.6" rx="1" />
                    </svg>
                  )}
                </button>
              );
            })}
          </div>
        </section>

        {!hydrated && (
          <div className="flex min-h-[60vh] items-center justify-center">
            <div className="flex flex-col items-center gap-4 rounded-2xl border border-dashed border-zinc-300 bg-white px-10 py-8 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
              <div className="h-12 w-12 animate-spin rounded-full border-4 border-emerald-500 border-t-transparent" />
              <div className="flex flex-col items-center gap-2 text-sm text-zinc-600 dark:text-zinc-300">
                <span className="font-semibold text-emerald-700 dark:text-emerald-200">
                  Loading your hero progress…
                </span>
                <span className="text-xs text-zinc-500 dark:text-zinc-400">
                  Hang tight while we restore filters and completion status.
                </span>
              </div>
            </div>
          </div>
        )}

        {hydrated && viewMode === "grid" ? (
          <section className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5">
            {filteredHeroes.map((hero) => {
              const isDone = Boolean(completedIds[hero.id]);
              return (
                <button
                  key={hero.id}
                  type="button"
                  aria-pressed={isDone}
                  onClick={() => toggleCompletion(hero.id)}
                  className={`flex h-full flex-col items-start gap-2 rounded-xl border p-3 text-left shadow-sm transition hover:-translate-y-0.5 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-emerald-500 dark:border-zinc-800 ${isDone
                      ? "border-emerald-200 bg-emerald-50 text-emerald-900 dark:border-emerald-900/60 dark:bg-emerald-950/40 dark:text-emerald-50"
                      : "border-zinc-200 bg-white text-zinc-900 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-50"
                    }`}
                >
                  <div className="relative h-24 w-full overflow-hidden rounded-lg border border-zinc-200 bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-800">
                    <Image
                      src={hero.image}
                      alt={hero.name}
                      fill
                      className="object-cover"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      priority
                    />
                  </div>
                  <div className="flex w-full items-center justify-between gap-2">
                    <h2 className="truncate text-sm font-semibold">
                      {hero.name}
                    </h2>
                    <span
                      className={`rounded-full px-2 py-1 text-[11px] font-semibold uppercase tracking-wide ${isDone
                          ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/60 dark:text-emerald-100"
                          : "bg-zinc-100 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-200"
                        }`}
                    >
                      {isDone ? "Done" : "Todo"}
                    </span>
                  </div>
                </button>
              );
            })}
            {!filteredHeroes.length && (
              <div className="col-span-full rounded-2xl border border-dashed border-zinc-300 bg-white p-6 text-center text-sm text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300">
                No heroes match this filter yet.
              </div>
            )}
          </section>
        ) : hydrated ? (
          <section className="flex flex-col gap-2">
            {filteredHeroes.map((hero) => {
              const isDone = Boolean(completedIds[hero.id]);
              return (
                <button
                  key={hero.id}
                  type="button"
                  aria-pressed={isDone}
                  onClick={() => toggleCompletion(hero.id)}
                  className={`flex items-center gap-3 rounded-lg border p-2 text-left shadow-sm transition hover:-translate-y-0.5 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-emerald-500 dark:border-zinc-800 ${isDone
                      ? "border-emerald-200 bg-emerald-50 text-emerald-900 dark:border-emerald-900/60 dark:bg-emerald-950/40 dark:text-emerald-50"
                      : "border-zinc-200 bg-white text-zinc-900 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-50"
                    }`}
                >
                  <div className="relative h-12 w-12 overflow-hidden rounded-md border border-zinc-200 bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-800">
                    <Image
                      src={hero.image}
                      alt={hero.name}
                      fill
                      className="object-cover"
                      sizes="48px"
                      priority
                    />
                  </div>
                  <div className="flex flex-1 items-center justify-between gap-2">
                    <h2 className="truncate text-sm font-semibold">
                      {hero.name}
                    </h2>
                    <span
                      className={`rounded-full px-2 py-1 text-[11px] font-semibold uppercase tracking-wide ${isDone
                          ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/60 dark:text-emerald-100"
                          : "bg-zinc-100 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-200"
                        }`}
                    >
                      {isDone ? "Done" : "Todo"}
                    </span>
                  </div>
                </button>
              );
            })}
            {!filteredHeroes.length && (
              <div className="rounded-2xl border border-dashed border-zinc-300 bg-white p-4 text-center text-sm text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300">
                No heroes match this filter yet.
              </div>
            )}
          </section>
        ) : null}
      </main>
    </div>
  );
}
