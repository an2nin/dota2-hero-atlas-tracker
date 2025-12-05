"use client";

import { Info, Square } from "lucide-react";
import Image from "next/image";
import { ChangeEvent } from "react";

import { Filter, ViewMode } from "../_store/useUiStore";

type RewardOption = {
  name: string;
  image: string;
};

type Props = {
  filter: Filter;
  viewMode: ViewMode;
  search: string;
  selectedRewards: string[];
  availableRewards: RewardOption[];
  onSearchChange: (value: string) => void;
  onSetFilter: (filter: Filter) => void;
  onToggleReward: (reward: string) => void;
  onClearRewards: () => void;
  onSetViewMode: (view: ViewMode) => void;
};

export function HeroControls({
  filter,
  viewMode,
  search,
  selectedRewards,
  availableRewards,
  onSearchChange,
  onSetFilter,
  onToggleReward,
  onClearRewards,
  onSetViewMode,
}: Props) {
  return (
    <section className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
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
          {(["basic", "detailed"] as ViewMode[]).map((mode) => {
            const active = viewMode === mode;
            return (
              <button
                key={mode}
                type="button"
                onClick={() => onSetViewMode(mode)}
                className={`inline-flex items-center gap-2 rounded-full border px-3 py-2 text-xs font-semibold uppercase tracking-wide transition ${
                  active
                    ? "border-emerald-600 bg-emerald-50 text-emerald-800 dark:border-emerald-400 dark:bg-emerald-950/60 dark:text-emerald-100"
                    : "border-zinc-200 text-zinc-700 hover:border-emerald-400 hover:text-emerald-800 dark:border-zinc-700 dark:text-zinc-200 dark:hover:text-emerald-100"
                }`}
              >
                {mode === "basic" ? (
                  <Square aria-hidden="true" className="h-4 w-4 text-current" strokeWidth={2.2} />
                ) : (
                  <Info aria-hidden="true" className="h-4 w-4 text-current" strokeWidth={2.2} />
                )}
                <span>{mode === "basic" ? "Basic" : "Detailed"}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="rounded-xl border border-dashed border-emerald-200 bg-emerald-50/60 p-3 dark:border-emerald-900 dark:bg-emerald-950/20">
        <div className="mb-2 flex flex-wrap items-center gap-2">
          <p className="text-xs font-semibold uppercase tracking-wide text-emerald-700 dark:text-emerald-200">
            Filter by materials
          </p>
          {selectedRewards.length > 0 && (
            <button
              type="button"
              onClick={onClearRewards}
              className="rounded-full border border-emerald-200 px-2 py-1 text-[11px] font-semibold text-emerald-700 transition hover:border-emerald-400 hover:bg-white/60 dark:border-emerald-800 dark:text-emerald-100 dark:hover:border-emerald-500/80 dark:hover:bg-emerald-950/60"
            >
              Clear ({selectedRewards.length})
            </button>
          )}
        </div>
        <div className="flex flex-wrap gap-2">
          {availableRewards.map((reward) => {
            const active = selectedRewards.includes(reward.name);
            return (
              <button
                key={reward.name}
                type="button"
                onClick={() => onToggleReward(reward.name)}
                aria-pressed={active}
                className={`flex items-center gap-2 rounded-full border px-2 py-1 pr-3 text-xs font-medium transition ${
                  active
                    ? "border-emerald-500/80 bg-white shadow-sm dark:border-emerald-600 dark:bg-emerald-900/60"
                    : "border-zinc-200 bg-white hover:border-emerald-400 dark:border-zinc-700 dark:bg-zinc-900 dark:hover:border-emerald-500/80"
                }`}
              >
                <Image
                  src={reward.image}
                  alt={reward.name}
                  width={24}
                  height={24}
                  className="h-6 w-6 rounded-full object-contain"
                />
                <span className="whitespace-nowrap">{reward.name}</span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
