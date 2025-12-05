'use client';

import { Check, Clock3 } from "lucide-react";
import Image from "next/image";

import type { Hero } from "../_constants/heroes";

type Props = {
  heroes: Hero[];
  completedIds: Record<string, boolean>;
  onToggle: (id: string) => void;
  showRewards: boolean;
};

export function HeroGrid({ heroes, completedIds, onToggle, showRewards }: Props) {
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
                className="object-contain p-1"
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
                  <Check aria-hidden="true" className="h-4 w-4 text-emerald-700 dark:text-emerald-100" />
                ) : (
                  <Clock3
                    aria-hidden="true"
                    className="h-4 w-4 text-zinc-600 dark:text-zinc-200"
                    strokeWidth={2.3}
                  />
                )}
              </span>
            </div>
            <div className="flex w-full items-center justify-between gap-2">
              <h2 className="truncate text-sm font-semibold">{hero.name}</h2>
            </div>
            {showRewards && hero.rewards.length > 0 && (
              <div className="flex w-full flex-wrap gap-2">
                {hero.rewards.map((reward) => (
                  <div
                    key={`${hero.id}-${reward.name}`}
                    className="flex items-center gap-2 rounded-full bg-zinc-100 px-2 py-1 text-xs text-zinc-700 ring-1 ring-zinc-200 dark:bg-zinc-800 dark:text-zinc-200 dark:ring-zinc-700"
                  >
                    <Image
                      src={reward.image}
                      alt={reward.name}
                      width={24}
                      height={24}
                      className="h-5 w-5 object-contain"
                    />
                    <span className="whitespace-nowrap font-semibold">{reward.quantity}x</span>
                    <span className="whitespace-nowrap text-[11px] font-medium text-zinc-600 dark:text-zinc-300">
                      {reward.name}
                    </span>
                  </div>
                ))}
              </div>
            )}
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
