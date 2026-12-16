import { saveNote } from "@/app/actions";

type Props = {
  habitId: string;
  day: string;
  note?: string | null;
};

export function NoteForm({ habitId, day, note }: Props) {
  return (
    <form action={saveNote} className="flex flex-col gap-3">
      <input type="hidden" name="habitId" value={habitId} />
      <input type="hidden" name="day" value={day} />
      <label htmlFor="note" className="sr-only">
        Note for today
      </label>
      <textarea
        id="note"
        name="note"
        rows={3}
        maxLength={500}
        defaultValue={note ?? ""}
        placeholder="How did today feel? Any trigger to remember?"
        className="field field-ruled"
      />
      <div className="flex justify-end">
        <button type="submit" className="btn btn-secondary">
          Save note
        </button>
      </div>
    </form>
  );
}
