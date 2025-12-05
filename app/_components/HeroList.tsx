'use client';

import Image from "next/image";

import type { Hero } from "../_constants/heroes";

type Props = {
  heroes: Hero[];
  completedIds: Record<string, boolean>;
  onToggle: (id: string) => void;
};

export function HeroList({ heroes, completedIds, onToggle }: Props) {
  return (
    <section className="flex flex-col gap-2">
      {heroes.map((hero) => {
        const isDone = Boolean(completedIds[hero.id]);
        return (
          <button
            key={hero.id}
            type="button"
            aria-pressed={isDone}
            onClick={() => onToggle(hero.id)}
            className={`flex items-center gap-3 rounded-lg border p-2 text-left shadow-sm transition hover:-translate-y-0.5 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-emerald-500 dark:border-zinc-800 ${
              isDone
                ? "border-emerald-200 bg-emerald-50 text-emerald-900 dark:border-emerald-900/60 dark:bg-emerald-950/40 dark:text-emerald-50"
                : "border-zinc-200 bg-white text-zinc-900 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-50"
            }`}
          >
            <div className="relative h-12 w-12 overflow-hidden rounded-md border border-zinc-200 bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-800">
              <Image
                src={hero.image}
                alt={hero.name}
                fill
                className="object-contain p-1"
                sizes="48px"
                priority
              />
            </div>
            <div className="flex flex-1 items-center justify-between gap-2">
              <h2 className="truncate text-sm font-semibold">{hero.name}</h2>
              <span
                className={`rounded-full px-2 py-1 text-[11px] font-semibold uppercase tracking-wide ${
                  isDone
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
      {!heroes.length && (
        <div className="rounded-2xl border border-dashed border-zinc-300 bg-white p-4 text-center text-sm text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300">
          No heroes match this filter yet.
        </div>
      )}
    </section>
  );
}
