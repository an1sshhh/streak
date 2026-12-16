"use client";

import { useActionState } from "react";

import { updateHabit } from "@/app/actions";
import { initialFormState } from "@/lib/form";
import { HabitFields } from "./habit-fields";
import { CheckIcon } from "./icons";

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
        <button type="submit" disabled={pending} className="btn btn-primary">
          {pending ? "Saving…" : "Save changes"}
        </button>
        {state.ok && !pending && (
          <span
            role="status"
            className="notice-ok inline-flex items-center gap-1.5 text-emerald-700 dark:text-emerald-300"
          >
            <CheckIcon className="size-4" />
            Saved
          </span>
        )}
        {state.error && (
          <span role="alert" className="notice">
            {state.error}
          </span>
        )}
      </div>
    </form>
  );
}
