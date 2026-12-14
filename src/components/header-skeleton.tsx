/** Placeholder for the sticky header so pages do not jump while loading. */
export function HeaderSkeleton() {
  return (
    <header className="sticky top-0 z-30 border-b border-line bg-canvas/55 backdrop-blur-2xl backdrop-saturate-150">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
        <div className="flex items-center gap-2.5">
          <span className="size-9 animate-pulse rounded-2xl bg-ink/[0.07] dark:bg-white/[0.08]" />
          <span className="flex flex-col gap-1.5">
            <span className="h-3 w-16 animate-pulse rounded-full bg-ink/[0.07] dark:bg-white/[0.08]" />
            <span className="h-2 w-20 animate-pulse rounded-full bg-ink/[0.05] dark:bg-white/[0.06]" />
          </span>
        </div>
        <div className="flex items-center gap-2">
          {Array.from({ length: 3 }).map((_, index) => (
            <span
              key={index}
              className="size-10 animate-pulse rounded-full bg-ink/[0.05] dark:bg-white/[0.06]"
            />
          ))}
        </div>
      </div>
    </header>
  );
}
