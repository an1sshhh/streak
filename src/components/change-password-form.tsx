"use client";

import { useActionState, useEffect, useRef } from "react";

import { changePassword } from "@/app/actions";
import { CheckIcon } from "@/components/icons";
import { initialFormState } from "@/lib/form";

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
    <form ref={formRef} action={formAction} className="flex flex-col gap-4">
      <div className="flex flex-col gap-1.5">
        <label htmlFor="current" className="field-label">
          Current password
        </label>
        <input
          id="current"
          name="current"
          type="password"
          autoComplete="current-password"
          required
          className="field"
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="next" className="field-label">
          New password
        </label>
        <input
          id="next"
          name="next"
          type="password"
          autoComplete="new-password"
          required
          minLength={8}
          placeholder="At least 8 characters"
          className="field"
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="confirm" className="field-label">
          Repeat new password
        </label>
        <input
          id="confirm"
          name="confirm"
          type="password"
          autoComplete="new-password"
          required
          minLength={8}
          className="field"
        />
      </div>

      {state.error && (
        <p role="alert" className="notice">
          {state.error}
        </p>
      )}

      <div className="mt-1 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-end">
        {state.ok && (
          <p
            role="status"
            className="notice-ok inline-flex items-center gap-1.5 text-emerald-700 sm:mr-auto dark:text-emerald-300"
          >
            <CheckIcon className="size-4 shrink-0" />
            Password changed.
          </p>
        )}

        <button
          type="submit"
          disabled={pending}
          className="btn btn-primary w-full sm:w-auto"
        >
          {pending ? "Saving…" : "Change password"}
        </button>
      </div>
    </form>
  );
}
