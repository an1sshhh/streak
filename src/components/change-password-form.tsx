"use client";

import { useActionState, useEffect, useRef } from "react";

import { changePassword } from "@/app/actions";
import { initialFormState } from "@/lib/form";

const field =
  "w-full rounded-2xl border border-line bg-card-strong px-4 py-3 text-sm outline-none transition placeholder:text-ink-soft/60 focus:border-indigo-400/60 focus:ring-4 focus:ring-indigo-500/10";

export function ChangePasswordForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const lastSeq = useRef(0);

  const [state, formAction, pending] = useActionState(
    changePassword,
    initialFormState,
  );

  useEffect(() => {
    if (state.seq === lastSeq.current) return;
    lastSeq.current = state.seq;
    if (state.ok) formRef.current?.reset();
  }, [state]);

  return (
    <form ref={formRef} action={formAction} className="flex flex-col gap-3">
      <label htmlFor="current" className="sr-only">
        Current password
      </label>
      <input
        id="current"
        name="current"
        type="password"
        autoComplete="current-password"
        required
        placeholder="Current password"
        className={field}
      />

      <label htmlFor="next" className="sr-only">
        New password
      </label>
      <input
        id="next"
        name="next"
        type="password"
        autoComplete="new-password"
        required
        minLength={8}
        placeholder="New password (at least 8 characters)"
        className={field}
      />

      <label htmlFor="confirm" className="sr-only">
        Repeat new password
      </label>
      <input
        id="confirm"
        name="confirm"
        type="password"
        autoComplete="new-password"
        required
        minLength={8}
        placeholder="Repeat new password"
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
      {state.ok && (
        <p
          role="status"
          className="rounded-xl bg-emerald-500/10 px-3 py-2 text-xs font-medium text-emerald-600 dark:text-emerald-400"
        >
          Password changed.
        </p>
      )}

      <div className="flex justify-end">
        <button
          type="submit"
          disabled={pending}
          className="focus-ring rounded-full bg-ink px-4 py-2 text-xs font-semibold text-canvas transition hover:opacity-90 active:scale-95 disabled:opacity-60"
        >
          {pending ? "Saving…" : "Change password"}
        </button>
      </div>
    </form>
  );
}
