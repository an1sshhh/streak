import Link from "next/link";

import { lock } from "@/app/actions";
import { authEnabled } from "@/lib/auth";
import { FlameIcon, LockIcon } from "./icons";
import { ThemeToggle } from "./theme-toggle";

export function AppHeader() {
  return (
    <header className="sticky top-0 z-30 border-b border-line bg-canvas/75 backdrop-blur-xl">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
        <Link
          href="/"
          className="focus-ring flex items-center gap-2.5 rounded-xl"
        >
          <span className="grid size-9 place-items-center rounded-2xl bg-linear-to-br from-indigo-500 via-violet-500 to-rose-500 text-white shadow-lg shadow-indigo-500/25">
            <FlameIcon className="size-5" />
          </span>
          <span className="flex flex-col leading-none">
            <span className="text-[15px] font-semibold tracking-tight">
              Streak
            </span>
            <span className="mt-0.5 text-[10px] font-medium tracking-[0.14em] text-ink-soft/80 uppercase">
              habit tracker
            </span>
          </span>
        </Link>

        <div className="flex items-center gap-2">
          {authEnabled() && (
            <form action={lock}>
              <button
                type="submit"
                aria-label="Lock the app"
                title="Lock"
                className="focus-ring grid size-10 place-items-center rounded-full border border-line bg-card text-ink-soft transition hover:text-ink active:scale-95"
              >
                <LockIcon className="size-[18px]" />
              </button>
            </form>
          )}
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
