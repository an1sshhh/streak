"use client";

import { deleteHabit } from "@/app/actions";
import { TrashIcon } from "./icons";

export function DeleteHabitForm({
  habitId,
  habitName,
}: {
  habitId: string;
  habitName: string;
}) {
  return (
    <form
      action={deleteHabit}
      onSubmit={(event) => {
        const confirmed = window.confirm(
          `Delete “${habitName}” and all of its check-ins? This cannot be undone.`,
        );
        if (!confirmed) event.preventDefault();
      }}
    >
      <input type="hidden" name="id" value={habitId} />
      <button
        type="submit"
        className="focus-ring inline-flex items-center gap-1.5 rounded-full border border-rose-500/30 px-4 py-2.5 text-sm font-semibold text-rose-600 transition hover:bg-rose-500/10 active:scale-95 dark:text-rose-400"
      >
        <TrashIcon className="size-4" />
        Delete habit
      </button>
    </form>
  );
}
