"use client";

import { useActionState } from "react";

import { signUp } from "@/app/actions";
import { initialFormState } from "@/lib/form";

export function SignUpForm() {
  const [state, formAction, pending] = useActionState(
    signUp,
    initialFormState,
  );

  return (
    <form action={formAction} className="flex flex-col gap-4">
      <div className="flex flex-col gap-1.5">
        <label htmlFor="email" className="field-label">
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
          className="field"
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="password" className="field-label">
          Password
        </label>
        <input
          id="password"
          name="password"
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
          Repeat password
        </label>
        <input
          id="confirm"
          name="confirm"
          type="password"
          autoComplete="new-password"
          required
          minLength={8}
          placeholder="Type it again"
          className="field"
        />
      </div>

      {state.error && (
        <p role="alert" className="notice">
          {state.error}
        </p>
      )}

      <button
        type="submit"
        disabled={pending}
        className="btn btn-primary btn-block mt-1"
      >
        {pending ? "Creating account…" : "Create account"}
      </button>
    </form>
  );
}
