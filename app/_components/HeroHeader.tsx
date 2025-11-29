'use client';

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
      <div className="flex items-center gap-3">
        <div className="rounded-full bg-emerald-100 px-4 py-2 text-sm font-medium text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-100">
          {completedCount} / {totalHeroes} complete
          <span className="ml-2 text-xs text-emerald-700 dark:text-emerald-200">
            {completionPercent}% ready
          </span>
        </div>
        <button
          type="button"
          onClick={onReset}
          className="rounded-full border border-zinc-300 px-4 py-2 text-sm font-medium text-zinc-700 transition hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-100 dark:hover:bg-zinc-800"
        >
          Reset progress
        </button>
      </div>
    </header>
  );
}
