import { Chain, type ChainLink } from "@/components/chain";
import { HeaderSkeleton } from "@/components/header-skeleton";

const OPEN_LINKS: ChainLink[] = Array.from({ length: 14 }, (_, index) => ({
  key: String(index),
  state: "open",
}));

/** Same structure as HabitHeatmap (month row, axis, square cells, legend). */
function HeatSkeleton({ weeks }: { weeks: number }) {
  return (
    <div className="w-full max-w-md">
      <div className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-2 gap-y-1.5">
        <span />
        <span className="h-[11px]" />
        <span className="w-[9px]" />
        <div className="heat-grid grid min-w-0 grid-flow-col auto-cols-fr grid-rows-[repeat(7,minmax(0,1fr))]">
          {Array.from({ length: weeks * 7 }, (_, index) => (
            <span
              key={index}
              className="skeleton block aspect-square w-full rounded-[3px]"
            />
          ))}
        </div>
      </div>
      <div className="mt-4 flex h-[17px] items-center">
        <span className="skeleton block h-3 w-28" />
      </div>
    </div>
  );
}

/**
 * Loading state for one habit. Mirrors the real page's geometry (plates,
 * paddings, line boxes) so nothing jumps when the content lands.
 */
export default function Loading() {
  return (
    <>
      <HeaderSkeleton />

      <main
        aria-busy="true"
        className="mx-auto w-full max-w-4xl flex-1 px-4 pt-6 pb-20 sm:px-6 sm:pt-8"
      >
        {/* Back link */}
        <div className="flex h-11 items-center">
          <span className="skeleton block h-4 w-16" />
        </div>

        {/* Hero plate */}
        <div className="plate mt-2 p-5 sm:p-7">
          <div className="flex items-start gap-4">
            <span className="skeleton block size-14 shrink-0 rounded-[10px]" />
            <div className="min-w-0 flex-1 pt-1">
              <span className="skeleton block h-8 w-48 max-w-full sm:h-10" />
              <span className="skeleton mt-2 block h-5 w-56 max-w-full" />
            </div>
            <span className="skeleton block size-[52px] shrink-0 rounded-[12px]" />
          </div>

          <div className="mt-8">
            <span className="skeleton block h-[62px] w-24 sm:h-[79px] sm:w-28" />
            <span className="skeleton mt-3 block h-5 w-56 max-w-full" />
          </div>

          <div className="mt-6 w-full">
            <Chain
              size="md"
              label="Loading"
              decorative
              links={OPEN_LINKS}
              className="w-full opacity-40"
            />
            <div className="mt-1 flex justify-between gap-3">
              <span className="skeleton block h-4 w-16" />
              <span className="skeleton block h-4 w-10" />
            </div>
          </div>
        </div>

        {/* Ledger */}
        <div className="ledger mt-4 grid grid-cols-2 sm:grid-cols-4">
          {Array.from({ length: 4 }, (_, index) => (
            <div key={index} className="flex flex-col gap-1.5 p-4 sm:p-5">
              <span className="skeleton block h-8 w-14" />
              <span className="skeleton block h-4 w-20" />
              {index === 2 && (
                <span className="skeleton block h-[18px] w-24" />
              )}
            </div>
          ))}
        </div>

        {/* The chain */}
        <div className="mt-10 sm:mt-12">
          <span className="skeleton mb-3 block h-[26px] w-32" />
          <div className="plate grid gap-6 p-5 sm:p-6 lg:grid-cols-[28rem_minmax(0,1fr)] lg:items-end lg:gap-10">
            <div className="sm:hidden">
              <HeatSkeleton weeks={8} />
            </div>
            <div className="hidden sm:block">
              <HeatSkeleton weeks={13} />
            </div>
            <div className="hidden flex-col gap-2 border-l border-seam py-0.5 pl-6 lg:flex">
              <span className="skeleton block h-3 w-56 max-w-full" />
              <span className="skeleton block h-3 w-40" />
            </div>
          </div>
        </div>

        {/* Logbook */}
        <div className="mt-10 sm:mt-12">
          <div className="mb-3 flex items-end justify-between gap-3">
            <span className="skeleton block h-[26px] w-28" />
            <span className="skeleton block h-4 w-20" />
          </div>
          <div className="plate flex flex-col gap-3 p-5 sm:p-6">
            <span className="skeleton block h-[98px] w-full rounded-[8px]" />
            <span className="skeleton block h-11 w-28 self-end rounded-[8px]" />
          </div>
        </div>

        {/* Edit habit */}
        <div className="plate mt-10 flex items-center justify-between gap-3 p-5 sm:mt-12 sm:p-6">
          <span className="skeleton block h-[26px] w-32" />
          <span className="skeleton block size-5" />
        </div>
      </main>
    </>
  );
}
