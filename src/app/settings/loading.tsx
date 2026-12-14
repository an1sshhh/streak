import { HeaderSkeleton } from "@/components/header-skeleton";

/** Loading state for the settings page: back link and two account cards. */
export default function Loading() {
  return (
    <>
      <HeaderSkeleton />

      <main className="mx-auto w-full max-w-2xl flex-1 px-4 pt-6 pb-16 sm:px-6 sm:pt-8">
        <span className="block h-4 w-28 animate-pulse rounded-full bg-ink/[0.05] dark:bg-white/[0.06]" />

        <div className="surface mt-4 flex flex-col gap-2 p-5 sm:p-6">
          <span className="h-5 w-24 animate-pulse rounded-full bg-ink/[0.07] dark:bg-white/[0.08]" />
          <span className="h-3 w-52 animate-pulse rounded-full bg-ink/[0.05] dark:bg-white/[0.06]" />
        </div>

        <div className="surface mt-4 flex flex-col gap-3 p-5 sm:p-6">
          <span className="h-4 w-40 animate-pulse rounded-full bg-ink/[0.07] dark:bg-white/[0.08]" />
          <span className="h-3 w-64 animate-pulse rounded-full bg-ink/[0.05] dark:bg-white/[0.06]" />
          <span className="mt-2 h-12 animate-pulse rounded-2xl bg-ink/[0.05] dark:bg-white/[0.06]" />
          <span className="h-12 animate-pulse rounded-2xl bg-ink/[0.05] dark:bg-white/[0.06]" />
          <span className="h-12 animate-pulse rounded-2xl bg-ink/[0.05] dark:bg-white/[0.06]" />
          <span className="mt-1 h-11 w-36 animate-pulse self-end rounded-2xl bg-indigo-500/20" />
        </div>
      </main>
    </>
  );
}
