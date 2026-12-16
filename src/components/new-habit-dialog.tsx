"use client";

import { useActionState, useEffect, useRef } from "react";

import { createHabit } from "@/app/actions";
import { cn } from "@/lib/cn";
import { initialFormState } from "@/lib/form";
import { HabitFields } from "./habit-fields";
import { CloseIcon, OpenLinkIcon } from "./icons";

type Props = {
  /** Zero habits: the tile becomes the full-width first-habit prompt. */
  empty?: boolean;
};

export function NewHabitDialog({ empty = false }: Props) {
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
        className={cn(
          "plate-dashed focus-ring group flex h-full w-full cursor-pointer p-5 text-ink-soft transition-colors hover:border-ink-soft hover:text-ink",
          empty
            ? "min-h-[200px] flex-col items-center justify-center gap-3 text-center sm:col-span-2 xl:col-span-3"
            : "min-h-[88px] flex-row items-center gap-4 text-left sm:min-h-[168px] sm:flex-col sm:items-start sm:justify-center sm:gap-3",
        )}
      >
        <OpenLinkIcon plus className="size-8 shrink-0" />
        <span className="flex flex-col gap-1">
          <span className="type-name text-ink">
            {empty ? "Add your first habit" : "New habit"}
          </span>
          <span className="text-[13px] leading-[1.45]">
            {empty
              ? "Pick one thing you want to own. One tick a day closes a link."
              : "Add another chain to keep."}
          </span>
        </span>
      </button>

      <dialog
        ref={dialogRef}
        aria-label="Create a habit"
        onClick={(event) => {
          if (event.target === dialogRef.current) close();
        }}
        className="sheet plate m-auto w-[min(30rem,calc(100vw-2rem))] max-w-none rounded-[12px] p-0 text-ink max-sm:mb-0 max-sm:max-h-[92dvh] max-sm:w-full max-sm:overflow-y-auto max-sm:rounded-b-none"
      >
        <form
          ref={formRef}
          action={formAction}
          className="flex flex-col gap-5 p-6 max-sm:pb-[calc(1.5rem+env(safe-area-inset-bottom))]"
        >
          <div className="flex items-start justify-between gap-3">
            <div>
              <h2 className="font-display text-[30px] leading-none font-bold">
                New habit
              </h2>
              <p className="mt-1.5 text-[13px] leading-[1.45] text-ink-soft">
                One tick a day keeps the chain closed.
              </p>
            </div>
            <button
              type="button"
              onClick={close}
              aria-label="Close"
              className="icon-btn -mt-1 -mr-2"
            >
              <CloseIcon className="size-[18px]" />
            </button>
          </div>

          <HabitFields autoFocus />

          {state.error && (
            <p role="alert" className="notice">
              {state.error}
            </p>
          )}

          <div className="flex justify-end gap-2">
            <button type="button" onClick={close} className="btn btn-ghost">
              Cancel
            </button>
            <button
              type="submit"
              disabled={pending}
              className="btn btn-primary"
            >
              {pending ? "Adding…" : "Add habit"}
            </button>
          </div>
        </form>
      </dialog>
    </>
  );
}
