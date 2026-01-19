'use client';

import { ChangeEvent, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Filter, Github, Package } from "lucide-react";

import { HeroLoading } from "../_components/HeroLoading";
import { materialsCatalog, type MaterialRarity } from "../_constants/materials";
import { useMaterialStore } from "../_store/useMaterialStore";

type MaterialField = "owned" | "needed";

export default function MaterialsPage() {
  const materialState = useMaterialStore((state) => state);

  const materials = materialsCatalog;

  const filteredMaterials = useMemo(() => {
    if (materialState.rarityFilter === "all") return materials;
    return materials.filter(
      (material) => material.rarity === materialState.rarityFilter,
    );
  }, [materials, materialState.rarityFilter]);

  const totals = filteredMaterials.reduce(
    (acc, material) => {
      const counts = materialState.materialCounts[material.name];
      const owned = counts?.owned ?? 0;
      const needed = counts?.needed ?? 0;
      acc.owned += owned;
      acc.needed += needed;
      acc.remaining += Math.max(needed - owned, 0);
      return acc;
    },
    { owned: 0, needed: 0, remaining: 0 },
  );

  const handleChange =
    (name: string, field: MaterialField) =>
    (event: ChangeEvent<HTMLInputElement>) => {
      const rawValue = event.target.value;
      const parsed = rawValue === "" ? 0 : Number.parseInt(rawValue, 10);
      const nextValue = Number.isFinite(parsed) ? parsed : 0;
      materialState.setMaterialCount(name, field, nextValue);
    };

  if (!materialState.hasHydrated) {
    return (
      <div className="min-h-screen bg-zinc-50 px-6 py-12 text-zinc-900 dark:bg-black dark:text-zinc-50">
        <main className="mx-auto flex w-full max-w-5xl flex-col gap-8">
          <HeroLoading
            title="Loading your materials tracker…"
            description="Hang tight while we restore your saved counts."
          />
        </main>
      </div>
    );
  }

  const rarityCardStyles: Record<MaterialRarity, string> = {
    common:
      "border-zinc-200/80 bg-white/70 dark:border-zinc-800/80 dark:bg-zinc-900/70",
    uncommon:
      "border-blue-200/80 bg-white/70 dark:border-blue-900/60 dark:bg-zinc-900/70",
    rare:
      "border-amber-300/80 bg-white/70 dark:border-amber-900/60 dark:bg-zinc-900/70",
  };

  const rarityBadgeStyles: Record<MaterialRarity, string> = {
    common:
      "border-zinc-200 bg-zinc-50 text-zinc-600 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-200",
    uncommon:
      "border-blue-200 bg-blue-50 text-blue-600 dark:border-blue-900/70 dark:bg-blue-950/40 dark:text-blue-200",
    rare:
      "border-amber-300 bg-amber-50 text-amber-700 dark:border-amber-900/70 dark:bg-amber-950/50 dark:text-amber-200",
  };

  return (
    <div className="min-h-screen bg-zinc-50 px-6 py-12 text-zinc-900 dark:bg-black dark:text-zinc-50">
      <main className="mx-auto flex w-full max-w-5xl flex-col gap-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full border border-zinc-200/80 bg-white/70 px-3.5 py-2 text-sm font-semibold text-zinc-800 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-500 dark:border-zinc-700/50 dark:bg-zinc-900 dark:text-zinc-100"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden />
            Hero tracker
          </Link>
          <a
            href="https://github.com/an2nin/dota2-hero-atlas-tracker"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-zinc-200/80 bg-white/70 px-3.5 py-2 text-sm font-semibold text-zinc-900 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-500 dark:border-zinc-700/50 dark:bg-zinc-900 dark:text-zinc-100"
          >
            <Github className="h-4 w-4" aria-hidden />
            Star on GitHub
          </a>
        </div>

        <header className="flex flex-col gap-4">
          <div className="flex items-center gap-3 text-emerald-600">
            <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-700 shadow-sm dark:bg-emerald-900/60 dark:text-emerald-100">
              <Package className="h-5 w-5" />
            </span>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-600">
                Event materials
              </p>
              <h1 className="text-3xl font-semibold tracking-tight">
                Materials Tracker
              </h1>
            </div>
          </div>
          <p className="max-w-2xl text-sm text-zinc-600 dark:text-zinc-400">
            Track your stash and targets for every atlas material. Enter what
            you have and what you still need, and the totals will stick across
            sessions.
          </p>
        </header>

        <section className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-2xl border border-emerald-200/70 bg-emerald-50/70 p-4 text-emerald-900 shadow-sm dark:border-emerald-900/50 dark:bg-emerald-950/40 dark:text-emerald-100">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-600 dark:text-emerald-200">
              Materials
            </p>
            <p className="mt-2 text-2xl font-semibold">
              {filteredMaterials.length}
            </p>
            <p className="text-xs text-emerald-700/80 dark:text-emerald-200/80">
              {materialState.rarityFilter === "all"
                ? "tracked items"
                : "filtered items"}
            </p>
          </div>
          <div className="rounded-2xl border border-zinc-200/80 bg-white/70 p-4 text-zinc-900 shadow-sm dark:border-zinc-800/80 dark:bg-zinc-900/70 dark:text-zinc-100">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400">
              Owned
            </p>
            <p className="mt-2 text-2xl font-semibold">{totals.owned}</p>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              total in stash
            </p>
          </div>
          <div className="rounded-2xl border border-zinc-200/80 bg-white/70 p-4 text-zinc-900 shadow-sm dark:border-zinc-800/80 dark:bg-zinc-900/70 dark:text-zinc-100">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400">
              Needed
            </p>
            <p className="mt-2 text-2xl font-semibold">{totals.needed}</p>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              goal quantity
            </p>
          </div>
          <div className="rounded-2xl border border-amber-200/70 bg-amber-50/70 p-4 text-amber-900 shadow-sm dark:border-amber-900/50 dark:bg-amber-950/40 dark:text-amber-100">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-700 dark:text-amber-200">
              Remaining
            </p>
            <p className="mt-2 text-2xl font-semibold">{totals.remaining}</p>
            <p className="text-xs text-amber-700/80 dark:text-amber-200/80">
              still missing
            </p>
          </div>
        </section>

        <section className="rounded-2xl border border-zinc-200/80 bg-white/70 p-4 shadow-sm dark:border-zinc-800/80 dark:bg-zinc-900/70">
          <div className="flex flex-wrap items-center gap-3">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-100">
              <Filter className="h-4 w-4" aria-hidden />
            </span>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-700 dark:text-emerald-200">
              Filter by rarity
            </p>
            <div className="flex flex-wrap gap-2">
              {(["all", "common", "uncommon", "rare"] as const).map((value) => {
                const isActive = materialState.rarityFilter === value;
                return (
                  <button
                    key={value}
                    type="button"
                    onClick={() => materialState.setRarityFilter(value)}
                    className={`rounded-full border px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] transition ${
                      isActive
                        ? "border-emerald-500/80 bg-emerald-50 text-emerald-800 dark:border-emerald-600/70 dark:bg-emerald-900/50 dark:text-emerald-100"
                        : "border-zinc-200 bg-white text-zinc-600 hover:border-emerald-300 hover:text-emerald-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:border-emerald-600/70"
                    }`}
                  >
                    {value}
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        <section className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {filteredMaterials.map((material) => {
            const counts = materialState.materialCounts[material.name] ?? {
              owned: 0,
              needed: 0,
            };
            const remaining = Math.max(counts.needed - counts.owned, 0);
            return (
              <div
                key={material.name}
                className={`flex flex-col gap-4 rounded-2xl border p-4 shadow-sm ${rarityCardStyles[material.rarity]}`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-zinc-200 bg-white/80 dark:border-zinc-800 dark:bg-zinc-900">
                      <Image
                        src={material.image}
                        alt={material.name}
                        width={36}
                        height={36}
                        className="h-9 w-9 object-contain"
                      />
                    </div>
                    <div>
                      <p className="text-sm font-semibold">{material.name}</p>
                      <span
                        className={`mt-1 inline-flex items-center rounded-full border px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.2em] ${rarityBadgeStyles[material.rarity]} ${material.rarity === "rare" ? "rare-sparkle" : ""}`}
                      >
                        {material.rarity}
                      </span>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400">
                      Remaining
                    </p>
                    <p className="text-lg font-semibold text-zinc-800 dark:text-zinc-100">
                      {remaining}
                    </p>
                  </div>
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  <label className="flex flex-col gap-1 text-xs font-semibold uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400">
                    Owned
                    <input
                      type="number"
                      min={0}
                      step={1}
                      inputMode="numeric"
                      value={counts.owned}
                      onChange={handleChange(material.name, "owned")}
                      className="h-10 rounded-xl border border-zinc-200/80 bg-white/80 px-3 text-sm font-semibold text-zinc-900 shadow-inner shadow-emerald-500/5 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/40 dark:border-zinc-800/80 dark:bg-zinc-950/60 dark:text-zinc-100"
                    />
                  </label>
                  <label className="flex flex-col gap-1 text-xs font-semibold uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400">
                    Needed
                    <input
                      type="number"
                      min={0}
                      step={1}
                      inputMode="numeric"
                      value={counts.needed}
                      onChange={handleChange(material.name, "needed")}
                      className="h-10 rounded-xl border border-zinc-200/80 bg-white/80 px-3 text-sm font-semibold text-zinc-900 shadow-inner shadow-emerald-500/5 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/40 dark:border-zinc-800/80 dark:bg-zinc-950/60 dark:text-zinc-100"
                    />
                  </label>
                </div>
              </div>
            );
          })}
        </section>
      </main>
    </div>
  );
}
