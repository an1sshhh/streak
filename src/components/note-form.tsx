import { saveNote } from "@/app/actions";

type Props = {
  habitId: string;
  day: string;
  note?: string | null;
};

export function NoteForm({ habitId, day, note }: Props) {
  return (
    <form action={saveNote} className="flex flex-col gap-2">
      <input type="hidden" name="habitId" value={habitId} />
      <input type="hidden" name="day" value={day} />
      <label htmlFor="note" className="sr-only">
        Note for today
      </label>
      <textarea
        id="note"
        name="note"
        rows={2}
        maxLength={500}
        defaultValue={note ?? ""}
        placeholder="How did today feel? Any trigger to remember?"
        className="w-full resize-none rounded-2xl border border-line bg-card-strong px-4 py-3 text-sm outline-none transition placeholder:text-ink-soft/60 focus:border-indigo-400/60 focus:ring-4 focus:ring-indigo-500/10"
      />
      <div className="flex justify-end">
        <button
          type="submit"
          className="focus-ring rounded-full bg-ink px-4 py-2 text-xs font-semibold text-canvas transition hover:opacity-90 active:scale-95"
        >
          Save note
        </button>
      </div>
    </form>
  );
}
