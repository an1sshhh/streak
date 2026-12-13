"use client";

import { useActionState } from "react";

import { unlock } from "@/app/actions";
import { initialFormState } from "@/lib/form";

export function UnlockForm() {
  const [state, formAction, pending] = useActionState(
    unlock,
    initialFormState,
  );

  return (
    <form action={formAction} className="flex flex-col gap-3">
      <label htmlFor="passcode" className="sr-only">
        Passcode
      </label>
      <input
        id="passcode"
        name="passcode"
        type="password"
        inputMode="text"
        autoComplete="current-password"
        autoFocus
        required
        placeholder="Your passcode"
        className="w-full rounded-2xl border border-line bg-card-strong px-4 py-3 text-center text-lg tracking-[0.3em] outline-none transition placeholder:text-sm placeholder:tracking-normal placeholder:text-ink-soft/60 focus:border-indigo-400/60 focus:ring-4 focus:ring-indigo-500/10"
      />

      {state.error && (
        <p
          role="alert"
          className="rounded-xl bg-rose-500/10 px-3 py-2 text-xs font-medium text-rose-600 dark:text-rose-400"
        >
          {state.error}
        </p>
      )}

      <button
        type="submit"
        disabled={pending}
        className="focus-ring w-full rounded-2xl bg-linear-to-r from-indigo-500 to-violet-500 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-500/25 transition hover:brightness-110 active:scale-[0.98] disabled:opacity-60"
      >
        {pending ? "Checking…" : "Unlock"}
      </button>
    </form>
  );
}
