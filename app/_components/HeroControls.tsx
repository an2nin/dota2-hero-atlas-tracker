'use client';

import { ChangeEvent } from "react";

import { Filter, ViewMode } from "../_store/useUiStore";

type Props = {
  filter: Filter;
  viewMode: ViewMode;
  search: string;
  onSearchChange: (value: string) => void;
  onSetFilter: (filter: Filter) => void;
  onSetViewMode: (view: ViewMode) => void;
};

export function HeroControls({
  filter,
  viewMode,
  search,
  onSearchChange,
  onSetFilter,
  onSetViewMode,
}: Props) {
  return (
    <section className="flex flex-wrap items-center justify-between gap-3">
      <div className="flex flex-wrap gap-2">
        {(["all", "completed", "pending"] as Filter[]).map((key) => {
          const isActive = filter === key;
          return (
            <button
              key={key}
              type="button"
              onClick={() => onSetFilter(key)}
              className={`rounded-full border px-4 py-2 text-sm font-medium transition ${
                isActive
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
          onChange={(e: ChangeEvent<HTMLInputElement>) =>
            onSearchChange(e.target.value)
          }
          className="h-10 rounded-lg border border-zinc-300 bg-white px-3 text-sm text-zinc-900 shadow-inner transition focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100"
        />
        {(["grid", "list"] as ViewMode[]).map((mode) => {
          const active = viewMode === mode;
          return (
            <button
              key={mode}
              type="button"
              onClick={() => onSetViewMode(mode)}
              className={`rounded-full border px-3 py-2 text-xs font-semibold uppercase tracking-wide transition ${
                active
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
  );
}
