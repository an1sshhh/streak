"use client";

import { useActionState } from "react";

import { updateHabit } from "@/app/actions";
import { initialFormState } from "@/lib/form";
import { HabitFields } from "./habit-fields";

type Props = {
  habit: {
    id: string;
    name: string;
    emoji: string;
    color: string;
    intention: string | null;
  };
};

export function EditHabitForm({ habit }: Props) {
  const [state, formAction, pending] = useActionState(
    updateHabit,
    initialFormState,
  );

  return (
    <form action={formAction} className="flex flex-col gap-5">
      <input type="hidden" name="id" value={habit.id} />

      <HabitFields
        defaultName={habit.name}
        defaultEmoji={habit.emoji}
        defaultColor={habit.color}
        defaultIntention={habit.intention}
      />

      <div className="flex flex-wrap items-center gap-3">
        <button
          type="submit"
          disabled={pending}
          className="focus-ring rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-canvas transition hover:opacity-90 active:scale-95 disabled:opacity-60"
        >
          {pending ? "Saving…" : "Save changes"}
        </button>
        {state.ok && !pending && (
          <span className="text-xs font-medium text-emerald-600 dark:text-emerald-400">
            Saved
          </span>
        )}
        {state.error && (
          <span className="text-xs font-medium text-rose-600 dark:text-rose-400">
            {state.error}
          </span>
        )}
      </div>
    </form>
  );
}
