'use client';

import Image from "next/image";

import type { Hero } from "../_constants/heroes";

type Props = {
  heroes: Hero[];
  completedIds: Record<string, boolean>;
  onToggle: (id: string) => void;
};

export function HeroGrid({ heroes, completedIds, onToggle }: Props) {
  return (
    <section className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5">
      {heroes.map((hero) => {
        const isDone = Boolean(completedIds[hero.id]);
        return (
          <button
            key={hero.id}
            type="button"
            aria-pressed={isDone}
            onClick={() => onToggle(hero.id)}
            className={`flex h-full flex-col items-start gap-2 rounded-xl border p-3 text-left shadow-sm transition hover:-translate-y-0.5 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-emerald-500 dark:border-zinc-800 ${
              isDone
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
              <span
                aria-label={isDone ? "Completed" : "Pending"}
                className={`absolute right-2 top-2 flex h-8 w-8 items-center justify-center rounded-full shadow-sm ring-1 ${
                  isDone
                    ? "bg-emerald-50 text-emerald-700 ring-emerald-500/50 dark:bg-emerald-900/80 dark:text-emerald-100 dark:ring-emerald-500/60"
                    : "bg-white/90 text-zinc-600 ring-zinc-200 dark:bg-black/60 dark:text-zinc-200 dark:ring-zinc-700"
                }`}
              >
                {isDone ? (
                  <svg
                    aria-hidden="true"
                    className="h-4 w-4"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    <path d="M9.4 16.2 5.7 12.5a1 1 0 0 1 1.4-1.4l2.3 2.3 7.5-7.5a1 1 0 0 1 1.4 1.4l-8.2 8.2a1 1 0 0 1-1.4 0Z" />
                  </svg>
                ) : (
                  <svg
                    aria-hidden="true"
                    className="h-4 w-4"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    <circle cx="12" cy="12" r="9" opacity="0.2" />
                    <path d="M12 6.5a1 1 0 0 1 1 1v3.7l2.4 1.4a1 1 0 1 1-1 1.8l-3-1.7a1 1 0 0 1-.5-.9V7.5a1 1 0 0 1 1-1Z" />
                  </svg>
                )}
              </span>
            </div>
            <div className="flex w-full items-center justify-between gap-2">
              <h2 className="truncate text-sm font-semibold">{hero.name}</h2>
            </div>
          </button>
        );
      })}
      {!heroes.length && (
        <div className="col-span-full rounded-2xl border border-dashed border-zinc-300 bg-white p-6 text-center text-sm text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300">
          No heroes match this filter yet.
        </div>
      )}
    </section>
  );
}
