'use client';

import { RotateCcw } from 'lucide-react';

type Props = {
  completedCount: number;
  totalHeroes: number;
  completionPercent: number;
  onReset: () => void;
};

export function HeroHeader({
  completedCount,
  totalHeroes,
  completionPercent,
  onReset,
}: Props) {
  return (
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
      <div className="grid grid-cols-12 justify-end gap-3">
        <div className="col-span-10 flex justify-end">
          <div className="w-fit min-w-[260px] rounded-2xl border border-emerald-200/60 bg-white/70 p-3 shadow-sm shadow-emerald-100/60 backdrop-blur-sm dark:border-emerald-700/40 dark:bg-emerald-950/50 dark:shadow-none">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-[0.08em] text-emerald-700 dark:text-emerald-200">
                Progress
              </span>
              <span className="text-xs font-medium text-zinc-500 dark:text-zinc-300">
                {completionPercent}% ready
              </span>
            </div>
            <div className="mt-2 flex items-end justify-between">
              <div className="text-2xl font-semibold text-emerald-800 dark:text-emerald-100">
                {completedCount} / {totalHeroes}
              </div>
              <span className="text-xs font-medium text-emerald-700 dark:text-emerald-300">
                heroes cleared
              </span>
            </div>
            <div className="mt-3 h-2.5 overflow-hidden rounded-full bg-emerald-100 dark:bg-emerald-900">
              <div
                className="h-full rounded-full bg-gradient-to-r from-emerald-500 via-emerald-400 to-emerald-300 shadow-inner transition-[width] duration-500 ease-out"
                style={{ width: `${completionPercent}%` }}
                aria-hidden
              />
            </div>
          </div>

        </div>
        <div className="col-span-2">
          <button
            type="button"
            onClick={onReset}
            className="h-full gap-2 rounded-xl border border-emerald-200/80 bg-emerald-50 px-3.5 py-2 text-sm font-semibold text-emerald-800 shadow-[0_6px_16px_rgba(16,185,129,0.14)] transition hover:-translate-y-0.5 hover:bg-emerald-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-500 dark:border-emerald-700/50 dark:bg-emerald-950/60 dark:text-emerald-100 dark:hover:bg-emerald-900"
          >
            <RotateCcw className="h-4 w-4 text-emerald-600 dark:text-emerald-300" aria-hidden />
            Reset progress
          </button>
        </div>
      </div>
    </header>
  );
}
