"use client";

import { useActionState } from "react";

import { signUp } from "@/app/actions";
import { initialFormState } from "@/lib/form";

const field =
  "w-full rounded-2xl border border-line bg-card-strong px-4 py-3 text-sm outline-none transition placeholder:text-ink-soft/60 focus:border-indigo-400/60 focus:ring-4 focus:ring-indigo-500/10";

export function SignUpForm() {
  const [state, formAction, pending] = useActionState(
    signUp,
    initialFormState,
  );

  return (
    <form action={formAction} className="flex flex-col gap-3">
      <label htmlFor="email" className="sr-only">
        Email
      </label>
      <input
        id="email"
        name="email"
        type="email"
        inputMode="email"
        autoComplete="email"
        autoFocus
        required
        placeholder="you@example.com"
        className={field}
      />

      <label htmlFor="password" className="sr-only">
        Password
      </label>
      <input
        id="password"
        name="password"
        type="password"
        autoComplete="new-password"
        required
        minLength={8}
        placeholder="Password (at least 8 characters)"
        className={field}
      />

      <label htmlFor="confirm" className="sr-only">
        Repeat password
      </label>
      <input
        id="confirm"
        name="confirm"
        type="password"
        autoComplete="new-password"
        required
        minLength={8}
        placeholder="Repeat password"
        className={field}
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
        {pending ? "Creating account…" : "Create account"}
      </button>
    </form>
  );
}
