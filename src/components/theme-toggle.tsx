"use client";

import { MoonIcon, SunIcon } from "./icons";

const STORAGE_KEY = "streak-theme";

/** Flips the `dark` class on <html>; the layout script restores it on load. */
export function ThemeToggle() {
  function toggle() {
    const root = document.documentElement;
    const next = root.classList.contains("dark") ? "light" : "dark";

    root.classList.toggle("dark", next === "dark");
    root.style.colorScheme = next;

    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Private mode — the theme still flips for this session.
    }
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Toggle light or dark theme"
      title="Toggle theme"
      className="focus-ring grid size-10 place-items-center rounded-full border border-line bg-card text-ink-soft transition hover:text-ink hover:shadow-sm active:scale-95"
    >
      <SunIcon className="hidden size-[18px] dark:block" />
      <MoonIcon className="size-[18px] dark:hidden" />
    </button>
  );
}
