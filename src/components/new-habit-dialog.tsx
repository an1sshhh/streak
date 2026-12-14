"use client";

import { useActionState, useEffect, useRef } from "react";

import { createHabit } from "@/app/actions";
import { initialFormState } from "@/lib/form";
import { HabitFields } from "./habit-fields";
import { CloseIcon, PlusIcon } from "./icons";

export function NewHabitDialog() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const lastSeq = useRef(0);

  const [state, formAction, pending] = useActionState(
    createHabit,
    initialFormState,
  );

  useEffect(() => {
    if (state.seq === lastSeq.current) return;
    lastSeq.current = state.seq;
    if (!state.ok) return;
    formRef.current?.reset();
    dialogRef.current?.close();
  }, [state]);

  function close() {
    dialogRef.current?.close();
  }

  return (
    <>
      <button
        type="button"
        onClick={() => dialogRef.current?.showModal()}
        className="surface focus-ring group flex h-full min-h-[168px] flex-col items-center justify-center gap-2 border-dashed p-6 text-ink-soft transition hover:border-indigo-400/50 hover:text-ink active:scale-[0.99]"
      >
        <span className="grid size-11 place-items-center rounded-full bg-ink/[0.05] transition group-hover:bg-indigo-500/15 group-hover:text-indigo-500 dark:bg-white/[0.07]">
          <PlusIcon className="size-5" />
        </span>
        <span className="text-sm font-semibold">New habit</span>
        <span className="text-[11px] text-ink-soft/70">
          Add another streak to protect
        </span>
      </button>

      <dialog
        ref={dialogRef}
        aria-label="Create a habit"
        onClick={(event) => {
          if (event.target === dialogRef.current) close();
        }}
        className="m-auto w-[min(30rem,calc(100vw-2rem))] rounded-[1.75rem] border border-line bg-card-strong p-0 text-ink shadow-2xl backdrop:bg-slate-950/35 backdrop:backdrop-blur-md"
      >
        <form ref={formRef} action={formAction} className="flex flex-col gap-5 p-6">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h2 className="text-lg font-semibold tracking-tight">
                New habit
              </h2>
              <p className="mt-0.5 text-xs text-ink-soft">
                One check-in per day keeps the streak alive.
              </p>
            </div>
            <button
              type="button"
              onClick={close}
              aria-label="Close"
              className="grid size-8 place-items-center rounded-full text-ink-soft transition hover:bg-ink/[0.06] hover:text-ink dark:hover:bg-white/10"
            >
              <CloseIcon className="size-4" />
            </button>
          </div>

          <HabitFields autoFocus />

          {state.error && (
            <p
              role="alert"
              className="rounded-xl bg-rose-500/10 px-3 py-2 text-xs font-medium text-rose-600 dark:text-rose-400"
            >
              {state.error}
            </p>
          )}

          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={close}
              className="rounded-full px-4 py-2.5 text-sm font-medium text-ink-soft transition hover:bg-ink/[0.06] hover:text-ink dark:hover:bg-white/10"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={pending}
              className="focus-ring inline-flex items-center gap-1.5 rounded-full bg-linear-to-r from-indigo-500 to-violet-500 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-indigo-500/25 transition hover:brightness-110 active:scale-95 disabled:opacity-60"
            >
              {pending ? "Adding…" : "Add habit"}
            </button>
          </div>
        </form>
      </dialog>
    </>
  );
}
