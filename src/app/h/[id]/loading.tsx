import { HeaderSkeleton } from "@/components/header-skeleton";

/** Loading state for one habit: back link, header card, stats, chain, notes. */
export default function Loading() {
  return (
    <>
      <HeaderSkeleton />

      <main className="mx-auto w-full max-w-4xl flex-1 px-4 pt-6 pb-16 sm:px-6 sm:pt-8">
        <span className="block h-4 w-28 animate-pulse rounded-full bg-ink/[0.05] dark:bg-white/[0.06]" />

        <div className="surface mt-4 h-40 animate-pulse" />

        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {Array.from({ length: 4 }).map((_, index) => (
            <div key={index} className="surface h-24 animate-pulse p-4" />
          ))}
        </div>

        <div className="surface mt-4 flex flex-col gap-3 p-5 sm:p-6">
          <span className="h-4 w-24 animate-pulse rounded-full bg-ink/[0.07] dark:bg-white/[0.08]" />
          <span className="h-3 w-56 animate-pulse rounded-full bg-ink/[0.05] dark:bg-white/[0.06]" />
          <span className="mt-2 h-40 animate-pulse rounded-2xl bg-ink/[0.04] dark:bg-white/[0.05]" />
        </div>

        <div className="surface mt-4 flex flex-col gap-3 p-5 sm:p-6">
          <span className="h-4 w-32 animate-pulse rounded-full bg-ink/[0.07] dark:bg-white/[0.08]" />
          <span className="h-3 w-64 animate-pulse rounded-full bg-ink/[0.05] dark:bg-white/[0.06]" />
          <span className="mt-2 h-20 animate-pulse rounded-2xl bg-ink/[0.04] dark:bg-white/[0.05]" />
        </div>

        <div className="surface mt-4 h-64 animate-pulse" />
      </main>
    </>
  );
}
