import { cn } from "@/lib/cn";
import { formatShortDay } from "@/lib/dates";
import { buildHeatmap } from "@/lib/heatmap";

type Props = {
  daysByHabit: string[][];
  today: string;
  weeks?: number;
};

const LEVELS = [
  "bg-ink/[0.06] dark:bg-white/[0.06]",
  "bg-indigo-500/25",
  "bg-indigo-500/45",
  "bg-indigo-500/70",
  "bg-indigo-500/90",
] as const;

/** How many habits were ticked off each day — the "consistency" view. */
export function ActivityHeatmap({ daysByHabit, today, weeks = 12 }: Props) {
  const habitCount = Math.max(1, daysByHabit.length);
  const counts = new Map<string, number>();

  for (const days of daysByHabit) {
    for (const day of days) {
      counts.set(day, (counts.get(day) ?? 0) + 1);
    }
  }

  const grid = buildHeatmap(counts.keys(), today, weeks);

  return (
    <div className="mx-auto w-full max-w-md">
      <div className="grid w-full grid-flow-col auto-cols-fr grid-rows-[repeat(7,minmax(0,1fr))] gap-[3px] sm:gap-1">
        {grid.map((week, weekIndex) =>
          week.cells.map((cell, cellIndex) => {
            if (cell.future) {
              return (
                <span key={cell.day} className="aspect-square w-full" />
              );
            }
            const count = counts.get(cell.day) ?? 0;
            const level = Math.min(
              LEVELS.length - 1,
              Math.ceil((count / habitCount) * (LEVELS.length - 1)),
            );
            return (
              <span
                key={cell.day}
                title={`${formatShortDay(cell.day)} · ${count}/${habitCount}`}
                style={{
                  animationDelay: `${Math.min(weekIndex * 7 + cellIndex, 42) * 6}ms`,
                }}
                className={cn(
                  "animate-cell aspect-square w-full rounded-[3px] transition-transform hover:scale-110",
                  LEVELS[count === 0 ? 0 : level],
                )}
              />
            );
          }),
        )}
      </div>
    </div>
  );
}
