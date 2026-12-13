import { addDays, startOfWeek } from "./dates";

export type HeatCell = { day: string; done: boolean; future: boolean };

export type HeatWeek = { start: string; cells: HeatCell[] };

/**
 * Build a Monday-first grid of `weeks` columns ending with the current week.
 */
export function buildHeatmap(
  days: Iterable<string>,
  today: string,
  weeks: number,
): HeatWeek[] {
  const done = new Set(days);
  const start = addDays(startOfWeek(today), -7 * (weeks - 1));

  return Array.from({ length: weeks }, (_, weekIndex) => {
    const weekStart = addDays(start, weekIndex * 7);
    const cells: HeatCell[] = Array.from({ length: 7 }, (_, dayIndex) => {
      const day = addDays(weekStart, dayIndex);
      return { day, done: done.has(day), future: day > today };
    });
    return { start: weekStart, cells };
  });
}

/** "Dec" style label, only when a month changes between columns. */
export function monthLabelFor(weekStart: string): string | null {
  const monthFormatter = new Intl.DateTimeFormat("en-GB", {
    month: "short",
    timeZone: "UTC",
  });
  return monthFormatter.format(new Date(`${weekStart}T00:00:00Z`));
}
