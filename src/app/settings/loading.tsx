import { HeaderSkeleton } from "@/components/header-skeleton";

function FieldSkeleton({ label }: { label: string }) {
  return (
    <div className="flex flex-col gap-1.5">
      <span className="flex h-[17px] items-center">
        <span className={`skeleton h-3.5 ${label}`} />
      </span>
      <span className="skeleton h-12 w-full rounded-[8px]" />
    </div>
  );
}

/** Loading state for the settings page: same geometry as the real page. */
export default function Loading() {
  return (
    <>
      <HeaderSkeleton />

      <main
        aria-busy="true"
        className="mx-auto w-full max-w-2xl flex-1 px-4 pt-6 pb-20 sm:px-6 sm:pt-8"
      >
        <span className="flex h-11 items-center">
          <span className="skeleton h-4 w-16" />
        </span>

        <span className="skeleton mt-2 block h-9 w-40" />
        <span className="mt-3 flex h-[23px] items-center">
          <span className="skeleton h-4 w-64 max-w-full" />
        </span>

        <div className="plate mt-8 p-5 sm:p-6">
          <span className="skeleton block h-[26px] w-48" />
          <span className="mt-1.5 mb-5 flex h-[19px] items-center">
            <span className="skeleton h-3.5 w-56 max-w-full" />
          </span>

          <div className="flex flex-col gap-4">
            <FieldSkeleton label="w-28" />
            <FieldSkeleton label="w-24" />
            <FieldSkeleton label="w-32" />
            <div className="mt-1 flex sm:justify-end">
              <span className="skeleton h-11 w-full rounded-[8px] bg-ink/[0.12] sm:w-40" />
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
