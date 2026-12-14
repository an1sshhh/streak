import { HeaderSkeleton } from "@/components/header-skeleton";

/** Loading state for the home page: hero, four stat tiles, today's cards. */
export default function Loading() {
  return (
    <>
      <HeaderSkeleton />

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 pt-6 pb-16 sm:px-6 sm:pt-10">
        <div className="surface h-56 animate-pulse p-6 sm:h-64 sm:p-8" />

        <div className="mt-4 grid grid-cols-2 gap-3 sm:mt-5 sm:grid-cols-4">
          {Array.from({ length: 4 }).map((_, index) => (
            <div key={index} className="surface h-24 animate-pulse p-4" />
          ))}
        </div>

        <div className="mt-8 mb-3 flex items-end justify-between gap-3 px-1 sm:mt-10">
          <div className="flex flex-col gap-2">
            <span className="h-5 w-20 animate-pulse rounded-full bg-ink/[0.07] dark:bg-white/[0.08]" />
            <span className="h-3 w-28 animate-pulse rounded-full bg-ink/[0.05] dark:bg-white/[0.06]" />
          </div>
          <span className="h-6 w-40 animate-pulse rounded-full bg-ink/[0.05] dark:bg-white/[0.06]" />
        </div>

        <div className="grid gap-3 sm:grid-cols-2 sm:gap-4 xl:grid-cols-3">
          {Array.from({ length: 3 }).map((_, index) => (
            <div key={index} className="surface h-44 animate-pulse p-5" />
          ))}
        </div>

        <div className="surface mt-8 h-64 animate-pulse sm:mt-10" />
      </main>
    </>
  );
}
