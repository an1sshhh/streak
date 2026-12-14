/** Loading state for the sign-in page: centered logo, card, small links. */
export default function Loading() {
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center px-4 py-16">
      <div className="w-full max-w-sm">
        <div className="mb-6 flex flex-col items-center gap-3">
          <span className="size-14 animate-pulse rounded-3xl bg-ink/[0.07] dark:bg-white/[0.08]" />
          <span className="h-5 w-36 animate-pulse rounded-full bg-ink/[0.07] dark:bg-white/[0.08]" />
          <span className="h-3 w-44 animate-pulse rounded-full bg-ink/[0.05] dark:bg-white/[0.06]" />
        </div>

        <div className="surface flex flex-col gap-3 p-6">
          <span className="h-12 animate-pulse rounded-2xl bg-ink/[0.05] dark:bg-white/[0.06]" />
          <span className="h-12 animate-pulse rounded-2xl bg-ink/[0.05] dark:bg-white/[0.06]" />
          <span className="h-12 animate-pulse rounded-2xl bg-indigo-500/20" />
        </div>

        <div className="mt-5 flex flex-col items-center gap-3">
          <span className="h-3 w-40 animate-pulse rounded-full bg-ink/[0.05] dark:bg-white/[0.06]" />
          <span className="h-3 w-56 animate-pulse rounded-full bg-ink/[0.04] dark:bg-white/[0.05]" />
        </div>
      </div>
    </main>
  );
}
