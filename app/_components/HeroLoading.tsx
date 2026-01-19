'use client';

type Props = {
  title?: string;
  description?: string;
};

export function HeroLoading({
  title = "Loading your hero progress…",
  description = "Hang tight while we restore filters and completion status.",
}: Props) {
  return (
    <div className="flex min-h-[60vh] items-center justify-center">
      <div className="flex flex-col items-center gap-4 rounded-2xl border border-dashed border-zinc-300 bg-white px-10 py-8 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
        <div className="h-12 w-12 animate-spin rounded-full border-4 border-emerald-500 border-t-transparent" />
        <div className="flex flex-col items-center gap-2 text-sm text-zinc-600 dark:text-zinc-300">
          <span className="font-semibold text-emerald-700 dark:text-emerald-200">
            {title}
          </span>
          <span className="text-xs text-zinc-500 dark:text-zinc-400">
            {description}
          </span>
        </div>
      </div>
    </div>
  );
}
