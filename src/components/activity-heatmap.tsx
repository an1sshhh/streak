import { cn } from "@/lib/cn";
import { formatShortDay } from "@/lib/dates";
import { buildHeatmap, monthLabelFor } from "@/lib/heatmap";

type Props = {
  daysByHabit: string[][];
  today: string;
  weeks?: number;
};

/** Ink ramp, theme-agnostic: ink flips with the theme. */
const LEVELS = [
  "bg-ink/[0.08]",
  "bg-ink/[0.22]",
  "bg-ink/[0.40]",
  "bg-ink/[0.62]",
] as const;

/** Monday-first axis; only M, W and F are labelled. */
const AXIS = ["M", "", "W", "", "F", "", ""] as const;

/**
 * How many habits were closed each day: the "consistency" view. A perfect
 * day (every habit closed) is ember, and consecutive perfect days in the same
 * week weld into one bar.
 */
export function ActivityHeatmap({ daysByHabit, today, weeks = 12 }: Props) {
  const habitCount = Math.max(1, daysByHabit.length);
  const hasHabits = daysByHabit.length > 0;
  const counts = new Map<string, number>();

  for (const days of daysByHabit) {
    for (const day of days) {
      counts.set(day, (counts.get(day) ?? 0) + 1);
    }
  }

  const grid = buildHeatmap(counts.keys(), today, weeks);

  const isPerfect = (day: string, future: boolean) =>
    hasHabits && !future && (counts.get(day) ?? 0) >= habitCount;

  let perfectCount = 0;
  for (const week of grid) {
    for (const cell of week.cells) {
      if (isPerfect(cell.day, cell.future)) perfectCount += 1;
    }
  }

  // Month labels: only where the month changes. The first column is only
  // labelled when the next two weeks share its month, so labels never collide.
  const monthOf = grid.map((week) => monthLabelFor(week.start));
  const monthLabels = monthOf.map((label, index) => {
    if (index === 0) {
      return monthOf[1] === label && monthOf[2] === label ? label : null;
    }
    return label !== monthOf[index - 1] ? label : null;
  });

  return (
    <div className="w-full max-w-xl">
      <div className="grid grid-cols-[0.875rem_minmax(0,1fr)] gap-x-2">
        <span aria-hidden />
        <div
          aria-hidden
          className="heat-grid mb-1.5 grid grid-flow-col auto-cols-fr"
        >
          {monthLabels.map((label, index) => (
            <span
              key={grid[index].start}
              className="type-micro overflow-visible whitespace-nowrap"
            >
              {label?.slice(0, 3)}
            </span>
          ))}
        </div>

        <div
          aria-hidden
          className="heat-grid grid grid-rows-[repeat(7,minmax(0,1fr))]"
        >
          {AXIS.map((letter, index) => (
            <span key={index} className="type-micro flex items-center">
              {letter}
            </span>
          ))}
        </div>

        <div
          role="img"
          aria-label={`Last ${weeks} weeks: ${perfectCount} perfect ${perfectCount === 1 ? "day" : "days"}`}
          className="heat-grid grid w-full grid-flow-col auto-cols-fr grid-rows-[repeat(7,minmax(0,1fr))]"
        >
          {grid.map((week) =>
            week.cells.map((cell, cellIndex) => {
              if (cell.future) {
                return <span key={cell.day} className="aspect-square w-full" />;
              }

              const count = counts.get(cell.day) ?? 0;
              const perfect = isPerfect(cell.day, cell.future);
              const next = week.cells[cellIndex + 1];
              const prev = week.cells[cellIndex - 1];
              const weld = perfect && next && isPerfect(next.day, next.future);
              const welded = perfect && prev && isPerfect(prev.day, prev.future);
              const level =
                count === 0
                  ? 0
                  : Math.min(3, Math.ceil((count / habitCount) * 3));

              return (
                <span
                  key={cell.day}
                  title={`${formatShortDay(cell.day)}: ${count} of ${daysByHabit.length}`}
                  className={cn(
                    "heat-cell aspect-square w-full rounded-[3px]",
                    perfect ? "bg-ember" : LEVELS[level],
                    weld && "heat-weld",
                    welded && "heat-welded",
                    cell.day === today
                      ? "outline outline-1 outline-offset-1 outline-ink/50"
                      : "hover:outline hover:outline-1 hover:outline-ink",
                  )}
                />
              );
            }),
          )}
        </div>
      </div>
    </div>
  );
}
