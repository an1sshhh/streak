import { Chain } from "./chain";
import { cn } from "@/lib/cn";
import { palette } from "@/lib/colors";
import { formatShortDay, weekdayIndex, weekdayInitial } from "@/lib/dates";

/* ------------------------------------------------------------------------
   WeekDots: the habit card's last 7 days as a small chain.
   ------------------------------------------------------------------------ */

type Props = {
  last7: { day: string; done: boolean }[];
  today: string;
  color: string;
  /** The habit's creation day (ISO). Days before it render as idle links. */
  since?: string;
};

export function WeekDots({ last7, today, color, since }: Props) {
  const accent = palette(color);
  const done = last7.filter((entry) => entry.done).length;

  return (
    <Chain
      size="sm"
      label={`Last 7 days: ${done} of 7 done`}
      className={cn(accent.vars, "w-[176px]")}
      links={last7.map(({ day, done: isDone }) => ({
        key: day,
        state: isDone
          ? "closed"
          : day === today
            ? "open"
            : since && day < since
              ? "idle"
              : "broken",
        today: day === today,
        title: `${formatShortDay(day)}${isDone ? ", done" : ""}`,
        label: weekdayInitial(weekdayIndex(day)),
        strongLabel: day === today,
      }))}
    />
  );
}
