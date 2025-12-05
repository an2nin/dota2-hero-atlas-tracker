"use client";

import Image from "next/image";
import { ChangeEvent } from "react";
import {
  CircleCheck,
  CircleDashed,
  ListChecks,
  Search as SearchIcon,
  Settings2,
} from "lucide-react";

import { MaterialRarity } from "../_constants/materials";
import { Filter } from "../_store/useUiStore";

type RewardOption = {
  name: string;
  image: string;
  rarity: MaterialRarity;
};

type Props = {
  filter: Filter;
  search: string;
  selectedRewards: string[];
  advancedFiltersEnabled: boolean;
  availableRewards: RewardOption[];
  onSearchChange: (value: string) => void;
  onSetFilter: (filter: Filter) => void;
  onToggleReward: (reward: string) => void;
  onClearRewards: () => void;
  onToggleAdvancedFilters: () => void;
};

export function HeroControls({
  filter,
  search,
  selectedRewards,
  advancedFiltersEnabled,
  availableRewards,
  onSearchChange,
  onSetFilter,
  onToggleReward,
  onClearRewards,
  onToggleAdvancedFilters,
}: Props) {
  const filterOptions: Array<{
    key: Filter;
    label: string;
    helper: string;
    Icon: typeof ListChecks;
  }> = [
    {
      key: "all",
      label: "All heroes",
      helper: "Full atlas",
      Icon: ListChecks,
    },
    {
      key: "completed",
      label: "Completed",
      helper: "Marked done",
      Icon: CircleCheck,
    },
    {
      key: "pending",
      label: "Pending",
      helper: "Left to conquer",
      Icon: CircleDashed,
    },
  ];

  const rarityStyles: Record<MaterialRarity, string> = {
    common: "border-zinc-200 bg-white hover:border-emerald-300 dark:border-zinc-700 dark:bg-zinc-900",
    uncommon: "border-blue-200 bg-white hover:border-blue-300 dark:border-blue-900/60 dark:bg-zinc-900",
    rare: "border-amber-300 bg-white hover:border-amber-400 dark:border-amber-800 dark:bg-zinc-900",
  };

  const groupedRewards: Record<MaterialRarity, RewardOption[]> = {
    common: [],
    uncommon: [],
    rare: [],
  };
  availableRewards.forEach((reward) => {
    groupedRewards[reward.rarity].push(reward);
  });

  const groupOrder: MaterialRarity[] = ["common", "uncommon", "rare"];

  return (
    <section className="flex flex-col gap-4">
      <div className="rounded-2xl border border-zinc-200/80 bg-white/70 p-4 shadow-sm backdrop-blur-sm dark:border-zinc-800/80 dark:bg-zinc-900/70">
        <div className="flex flex-col gap-4">
          <div className="flex flex-wrap gap-2">
            {filterOptions.map(({ key, label, helper, Icon }) => {
              const isActive = filter === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => onSetFilter(key)}
                  className={`group relative flex items-center gap-3 rounded-xl border px-4 py-3 text-left shadow-[0_1px_0_rgba(0,0,0,0.04)] transition ${
                    isActive
                      ? "border-emerald-500/80 bg-gradient-to-r from-emerald-100/80 via-emerald-50 to-emerald-100/70 text-emerald-900 dark:from-emerald-900/60 dark:via-emerald-950/40 dark:to-emerald-900/50 dark:text-emerald-50"
                      : "border-zinc-200/80 bg-white/50 text-zinc-800 hover:border-emerald-300 hover:bg-emerald-50/40 dark:border-zinc-800/80 dark:bg-zinc-900/60 dark:text-zinc-100 dark:hover:border-emerald-700/80 dark:hover:bg-emerald-950/40"
                  }`}
                >
                  <span
                    className={`flex h-9 w-9 items-center justify-center rounded-lg transition ${
                      isActive
                        ? "bg-emerald-500/15 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-100"
                        : "bg-zinc-100 text-zinc-600 group-hover:bg-emerald-100/70 group-hover:text-emerald-700 dark:bg-zinc-800 dark:text-zinc-300 dark:group-hover:bg-emerald-900/40"
                    }`}
                  >
                    <Icon className="h-4 w-4" strokeWidth={2.2} />
                  </span>
                  <span className="flex flex-col">
                    <span className="text-sm font-semibold">{label}</span>
                    <span className="text-xs text-zinc-500 dark:text-zinc-400">
                      {helper}
                    </span>
                  </span>
                  {isActive && (
                    <span className="absolute -top-2 -right-2 h-7 w-7 rounded-full bg-emerald-500/20 blur-xl transition" />
                  )}
                </button>
              );
            })}
          </div>

          <div className="flex flex-col gap-3 md:flex-row md:items-center">
            <label className="relative flex-1" htmlFor="hero-search">
              <span className="sr-only">Search heroes</span>
              <SearchIcon className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
              <input
                id="hero-search"
                type="search"
                placeholder="Search heroes, IDs, fragments..."
                value={search}
                onChange={(e: ChangeEvent<HTMLInputElement>) =>
                  onSearchChange(e.target.value)
                }
                className="h-11 w-full rounded-xl border border-zinc-200/80 bg-white/70 pl-10 pr-4 text-sm text-zinc-900 shadow-inner shadow-emerald-500/5 transition placeholder:text-zinc-400 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/40 dark:border-zinc-800/80 dark:bg-zinc-950/60 dark:text-zinc-100 dark:placeholder:text-zinc-500 dark:focus:border-emerald-400 dark:focus:ring-emerald-500/30"
              />
            </label>

            <button
              type="button"
              onClick={onToggleAdvancedFilters}
              className={`group flex items-center gap-3 rounded-xl border px-4 py-3 text-left transition ${
                advancedFiltersEnabled
                  ? "border-emerald-500/80 bg-emerald-50 text-emerald-800 shadow-sm dark:border-emerald-500/70 dark:bg-emerald-900/50 dark:text-emerald-50"
                  : "border-zinc-200/80 bg-white/60 text-zinc-800 hover:border-emerald-300 hover:text-emerald-800 dark:border-zinc-800/80 dark:bg-zinc-900/60 dark:text-zinc-100 dark:hover:border-emerald-700/80"
              }`}
              aria-pressed={advancedFiltersEnabled}
            >
              <span
                className={`flex h-9 w-9 items-center justify-center rounded-lg transition ${
                  advancedFiltersEnabled
                    ? "bg-emerald-500/15 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-100"
                    : "bg-zinc-100 text-zinc-500 group-hover:text-emerald-700 dark:bg-zinc-800 dark:text-zinc-300"
                }`}
              >
                <Settings2 className="h-4 w-4" strokeWidth={2.2} />
              </span>
              <span className="flex flex-col">
                <span className="text-[11px] font-semibold uppercase tracking-wide">
                  Advanced filters
                </span>
                <span className="text-xs text-zinc-500 dark:text-zinc-300">
                  {advancedFiltersEnabled ? "Enabled" : "Off"}{" "}
                  {selectedRewards.length > 0 &&
                    `• ${selectedRewards.length} material${selectedRewards.length > 1 ? "s" : ""} selected`}
                </span>
              </span>
            </button>
          </div>
        </div>
      </div>

      {advancedFiltersEnabled && (
        <div className="rounded-2xl border border-emerald-200/80 bg-gradient-to-r from-emerald-50 via-white to-emerald-50 p-4 shadow-inner dark:border-emerald-900/70 dark:from-emerald-950/40 dark:via-zinc-950/80 dark:to-emerald-950/40">
          <div className="mb-2 flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-2">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-100">
                <Settings2 className="h-3.5 w-3.5" />
              </span>
              <p className="text-xs font-semibold uppercase tracking-wide text-emerald-700 dark:text-emerald-200">
                Material filters
              </p>
            </div>
            {selectedRewards.length > 0 && (
              <button
                type="button"
                onClick={onClearRewards}
                className="rounded-full border border-emerald-200 bg-white/70 px-3 py-1 text-[11px] font-semibold text-emerald-700 transition hover:border-emerald-400 hover:bg-white dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-50 dark:hover:border-emerald-600"
              >
                Clear ({selectedRewards.length})
              </button>
            )}
          </div>
          <div className="flex flex-col gap-3">
            {groupOrder.map((rarity) => {
              const items = groupedRewards[rarity];
              if (!items.length) return null;
              return (
                <div key={rarity} className="flex flex-col gap-2">
                  <p className="text-[11px] font-semibold uppercase tracking-wide text-emerald-700 dark:text-emerald-200">
                    {rarity}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {items.map((reward) => {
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
                              : rarityStyles[reward.rarity]
                          } ${
                            reward.rarity === "rare" ? "rare-sparkle" : ""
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
              );
            })}
          </div>
        </div>
      )}
    </section>
  );
}
