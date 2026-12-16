import { HeaderSkeleton } from "@/components/header-skeleton";
import { Chain, type ChainLink } from "@/components/chain";

/**
 * Loading state for the dashboard. Copies the real geometry (same .board
 * grid, same plates, same line boxes) so nothing jumps when content lands.
 */

const openLinks = (count: number, labelled = false): ChainLink[] =>
  Array.from({ length: count }, (_, index) => ({
    key: String(index),
    state: "open",
    // A non-breaking space keeps the label row (and so the real height)
    // without printing weekday letters we do not know yet.
    label: labelled ? " " : undefined,
  }));

function Bar({ className }: { className: string }) {
  return <span className={`skeleton block ${className}`} />;
}

export default function Loading() {
  return (
    <>
      <HeaderSkeleton />

      <main
        aria-busy="true"
        aria-label="Loading today"
        className="board mx-auto grid w-full max-w-6xl flex-1 content-start grid-cols-1 gap-y-10 px-4 pt-6 pb-20 sm:gap-y-12 sm:px-6 sm:pt-10 lg:grid-cols-[minmax(0,1fr)_22rem] lg:gap-x-12"
      >
        {/* Hero */}
        <section className="min-w-0 lg:col-start-1 lg:row-start-1">
          <div className="flex h-[19px] items-center">
            <Bar className="h-3.5 w-40" />
          </div>
          <div className="mt-2 flex h-[38px] items-center lg:h-[53px]">
            <Bar className="h-8 w-64 max-w-full lg:h-11" />
          </div>
          <div className="mt-2 flex h-[26px] items-center">
            <Bar className="h-4 w-56 max-w-full" />
          </div>
          <div className="mt-6 flex items-end gap-5">
            <Chain
              size="lg"
              halo="canvas"
              label="Loading"
              decorative
              links={openLinks(5)}
              className="opacity-40 lg:h-[88px] lg:w-auto"
            />
          </div>
          <div className="mt-6 flex max-w-md flex-col justify-center gap-2 border-l-2 border-seam py-0.5 pl-3">
            <Bar className="h-3 w-72 max-w-full" />
            <Bar className="h-3 w-48" />
          </div>
        </section>

        {/* Today */}
        <section className="min-w-0 lg:col-span-2 lg:row-start-2">
          <div className="mb-3 flex items-center justify-between gap-3">
            <div className="flex h-[26px] items-center">
              <Bar className="h-6 w-24" />
            </div>
            <Bar className="h-3.5 w-24" />
          </div>

          <div className="grid gap-3 sm:grid-cols-2 sm:gap-4 xl:grid-cols-3">
            {Array.from({ length: 3 }).map((_, index) => (
              <div
                key={index}
                className="plate habit-plate flex flex-col gap-4 p-5"
              >
                <div className="flex items-start gap-3">
                  <Bar className="size-11 shrink-0 rounded-[8px]" />
                  <div className="min-w-0 flex-1 pt-0.5">
                    <div className="flex h-[22px] items-center">
                      <Bar className="h-4 w-32 max-w-full" />
                    </div>
                    <Bar className="mt-1.5 h-3 w-40 max-w-full" />
                  </div>
                  <Bar className="size-[52px] shrink-0 rounded-[12px]" />
                </div>

                <div className="flex h-[33px] items-end gap-3">
                  <Bar className="h-8 w-20" />
                  <Bar className="mb-0.5 h-3.5 w-14" />
                </div>

                <div className="mt-auto flex items-end justify-between gap-3">
                  <Chain
                    size="sm"
                    label="Loading"
                    decorative
                    links={openLinks(7, true)}
                    className="w-[176px] opacity-40"
                  />
                  <Bar className="mb-1 h-3.5 w-24" />
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Ledger */}
        <section className="min-w-0 lg:col-start-2 lg:row-start-1 lg:self-end">
          <div className="ledger grid grid-cols-2">
            {Array.from({ length: 4 }).map((_, index) => (
              <div key={index} className="flex flex-col gap-1.5 p-4 sm:p-5">
                <div className="flex h-[32px] items-end">
                  <Bar className="h-8 w-14" />
                </div>
                <div className="flex h-[17px] items-center">
                  <Bar className="h-3 w-24 max-w-full" />
                </div>
                {index % 2 === 1 && (
                  <div className="flex h-[19px] items-center">
                    <Bar className="h-3 w-16" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Last 16 weeks */}
        <section className="min-w-0 lg:col-span-2 lg:row-start-3">
          <div className="mb-3 flex h-[26px] items-center">
            <Bar className="h-6 w-36" />
          </div>
          <div className="plate grid gap-6 p-5 sm:p-6 lg:grid-cols-[36rem_minmax(0,1fr)] lg:items-end lg:gap-10">
            {/* Same grid as ActivityHeatmap, without data */}
            <div className="w-full max-w-xl">
              <div className="grid grid-cols-[0.875rem_minmax(0,1fr)] gap-x-2">
                <span />
                <span className="mb-1.5 block h-[11px]" />
                <span />
                <div className="heat-grid grid w-full grid-flow-col auto-cols-fr grid-rows-[repeat(7,minmax(0,1fr))]">
                  {Array.from({ length: 16 * 7 }).map((_, index) => (
                    <span
                      key={index}
                      className="skeleton block aspect-square w-full rounded-[3px]"
                    />
                  ))}
                </div>
              </div>
            </div>
            <div className="flex flex-col gap-3 lg:border-l lg:border-seam lg:pl-6">
              <div className="flex flex-col gap-2 py-0.5">
                <Bar className="h-3 w-64 max-w-full" />
                <Bar className="h-3 w-52 max-w-full" />
                <Bar className="h-3 w-40" />
              </div>
              <Bar className="h-4 w-44" />
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
