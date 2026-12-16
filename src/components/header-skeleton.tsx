/** Placeholder for the sticky header; same geometry as AppHeader so nothing jumps. */
export function HeaderSkeleton() {
  return (
    <header className="sticky top-0 z-30 border-b border-seam bg-canvas">
      <div className="mx-auto flex h-14 w-full max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
        <div className="flex items-center gap-2">
          <span className="skeleton h-5 w-10" />
          <span className="skeleton h-5 w-20" />
        </div>
        <div className="flex items-center gap-1">
          {Array.from({ length: 3 }).map((_, index) => (
            <span key={index} className="skeleton size-11 rounded-[8px]" />
          ))}
        </div>
      </div>
    </header>
  );
}
