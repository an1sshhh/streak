import Link from "next/link";

import { signOut } from "@/app/actions";
import { ChainMarkIcon, GearIcon, LogOutIcon } from "./icons";
import { ThemeToggle } from "./theme-toggle";

export function AppHeader() {
  return (
    <header className="sticky top-0 z-30 border-b border-seam bg-canvas">
      <div className="mx-auto flex h-14 w-full max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
        <Link
          href="/"
          className="focus-ring flex items-center gap-2 rounded-[8px]"
        >
          <ChainMarkIcon className="h-5 w-auto shrink-0 text-ink" />
          <span className="font-display text-[24px] leading-none font-extrabold">
            Streak
          </span>
        </Link>

        <div className="flex items-center gap-1">
          <Link
            href="/settings"
            aria-label="Settings"
            title="Settings"
            className="icon-btn"
          >
            <GearIcon className="size-[18px]" />
          </Link>
          <form action={signOut}>
            <button
              type="submit"
              aria-label="Sign out"
              title="Sign out"
              className="icon-btn"
            >
              <LogOutIcon className="size-[18px]" />
            </button>
          </form>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
