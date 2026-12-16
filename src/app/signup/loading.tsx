import { Chain } from "@/components/chain";
import { ChainMarkIcon } from "@/components/icons";
import { ThemeToggle } from "@/components/theme-toggle";

/** Loading state for the sign-up page: the same column as the real page, with three field rows. */
export default function Loading() {
  return (
    <main
      aria-busy="true"
      className="relative flex min-h-dvh flex-col items-center justify-center px-4 py-16"
    >
      <p className="absolute top-4 left-4 flex h-10 items-center gap-2">
        <ChainMarkIcon className="h-5 w-auto" />
        <span className="font-display text-[24px] leading-none font-extrabold">
          Streak
        </span>
      </p>
      <div className="fixed top-4 right-4 z-20">
        <ThemeToggle />
      </div>

      <div className="w-full max-w-sm">
        <Chain
          size="md"
          decorative
          halo="canvas"
          label="Loading"
          className="mx-auto block max-w-[8rem] opacity-40"
          links={[
            { key: "a", state: "open" },
            { key: "b", state: "open" },
            { key: "c", state: "open" },
          ]}
        />

        <span className="skeleton mx-auto mt-6 block h-[38px] w-44" />
        <span className="mt-2 flex h-[23px] items-center justify-center">
          <span className="skeleton h-4 w-52" />
        </span>

        <div className="plate mt-6 flex flex-col gap-4 p-6">
          <div className="flex flex-col gap-1.5">
            <span className="flex h-[17px] items-center">
              <span className="skeleton h-3.5 w-16" />
            </span>
            <span className="skeleton h-12 w-full rounded-[8px]" />
          </div>
          <div className="flex flex-col gap-1.5">
            <span className="flex h-[17px] items-center">
              <span className="skeleton h-3.5 w-16" />
            </span>
            <span className="skeleton h-12 w-full rounded-[8px]" />
          </div>
          <div className="flex flex-col gap-1.5">
            <span className="flex h-[17px] items-center">
              <span className="skeleton h-3.5 w-16" />
            </span>
            <span className="skeleton h-12 w-full rounded-[8px]" />
          </div>
          <span className="skeleton mt-1 h-12 w-full rounded-[8px] bg-ink/[0.12]" />
        </div>

        <span className="mt-5 flex h-5 items-center justify-center">
          <span className="skeleton h-3.5 w-40" />
        </span>
        <span className="mt-3 flex h-[19px] items-center justify-center">
          <span className="skeleton h-3 w-48" />
        </span>
      </div>
    </main>
  );
}
