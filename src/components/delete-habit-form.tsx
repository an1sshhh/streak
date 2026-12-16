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
      {/* Destructive, but never red: ink on a seam border, ember on hover.
          The ember trash glyph marks it as the one dangerous control. */}
      <button type="submit" className="btn btn-danger">
        <TrashIcon className="size-4" />
        Delete habit
      </button>
    </form>
  );
}
