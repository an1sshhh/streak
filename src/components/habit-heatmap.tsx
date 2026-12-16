"use client";

import { useOptimistic, useTransition } from "react";

import { toggleHabitDay } from "@/app/actions";
import { cn } from "@/lib/cn";
import { palette } from "@/lib/colors";
import { formatShortDay } from "@/lib/dates";
import { buildHeatmap, monthLabelFor, type HeatWeek } from "@/lib/heatmap";

type Props = {
  habitId: string;
  days: string[];
  today: string;
  color: string;
  weeks?: number;
  /** The habit's creation day (ISO). Earlier undone days read as "not yet", not missed. */
  since?: string;
};

/** Monday-first axis: only M, W and F are named, the rest stay quiet. */
const WEEKDAY_LABELS = ["M", "", "W", "", "F", "", ""] as const;

/**
 * One label per month, on the first column of that month. The very first
 * column is skipped when the month changes on the next one, so two labels
 * never collide on narrow screens.
 */
function monthLabels(grid: HeatWeek[]): (string | null)[] {
  const raw = grid.map((week) => monthLabelFor(week.start));
  return raw.map((label, index) => {
    if (index === 0) return raw[1] === label || raw.length === 1 ? label : null;
    return label !== raw[index - 1] ? label : null;
  });
}

export function HabitHeatmap({
  habitId,
  days,
  today,
  color,
  weeks = 13,
  since,
}: Props) {
  const accent = palette(color);
  const [optimisticDays, applyToggle] = useOptimistic(
    days,
    (state: string[], update: { day: string; done: boolean }) =>
      update.done
        ? [...state.filter((day) => day !== update.day), update.day]
        : state.filter((day) => day !== update.day),
  );
  const [, startTransition] = useTransition();

  const grid = buildHeatmap(optimisticDays, today, weeks);
  const months = monthLabels(grid);

  function toggle(day: string, done: boolean) {
    startTransition(async () => {
      applyToggle({ day, done });
      await toggleHabitDay(habitId, day);
    });
  }

  return (
    <div className={cn("w-full max-w-md", accent.vars)}>
      <div className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-2 gap-y-1.5">
        {/* Month row: same columns as the grid, offset by the axis column. */}
        <span aria-hidden />
        <div
          aria-hidden
          className="heat-grid grid grid-flow-col auto-cols-fr"
        >
          {months.map((label, index) => (
            <span
              key={grid[index].start}
              className="type-micro h-[11px] whitespace-nowrap"
            >
              {label?.slice(0, 3)}
            </span>
          ))}
        </div>

        <div
          aria-hidden
          className="heat-grid grid grid-rows-[repeat(7,minmax(0,1fr))]"
        >
          {WEEKDAY_LABELS.map((label, index) => (
            <span
              key={index}
              className="type-micro flex items-center justify-end"
            >
              {label}
            </span>
          ))}
        </div>

        <div
          role="group"
          aria-label={`Last ${weeks} weeks`}
          className="heat-grid grid min-w-0 grid-flow-col auto-cols-fr grid-rows-[repeat(7,minmax(0,1fr))]"
        >
          {grid.map((week) =>
            week.cells.map((cell, cellIndex) => {
              if (cell.future) {
                return (
                  <span
                    key={cell.day}
                    className="aspect-square w-full rounded-[3px] border border-dashed border-seam"
                  />
                );
              }

              const next = week.cells[cellIndex + 1];
              const previous = week.cells[cellIndex - 1];
              const weldDown = cell.done && next?.done;
              const weldUp = cell.done && previous?.done;
              const isToday = cell.day === today;

              return (
                <button
                  key={cell.day}
                  type="button"
                  onClick={() => toggle(cell.day, !cell.done)}
                  title={`${formatShortDay(cell.day)}${cell.done ? ", done" : ""}`}
                  aria-label={`${formatShortDay(cell.day)}: ${cell.done ? "mark as not done" : "mark as done"}`}
                  aria-pressed={cell.done}
                  className={cn(
                    "heat-cell habit-heat-cell focus-ring aspect-square w-full cursor-pointer rounded-[3px] transition-colors duration-150 hover:outline hover:outline-1 hover:outline-ink",
                    cell.done
                      ? "bg-[var(--accent)]"
                      : since && cell.day < since
                        ? "bg-transparent shadow-[inset_0_0_0_1px_var(--seam)]"
                        : "bg-ink/[0.08]",
                    weldDown && "heat-weld",
                    weldUp && "heat-welded",
                    isToday &&
                      !cell.done &&
                      "shadow-[inset_0_0_0_1.5px_var(--ember)]",
                  )}
                />
              );
            }),
          )}
        </div>
      </div>

      <div className="type-label mt-4 flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
        <p>Tap a day to fix it.</p>
        <p className="flex items-center gap-3">
          <span className="inline-flex items-center gap-1.5">
            <span aria-hidden className="size-3 rounded-[3px] bg-ink/[0.08]" />
            Missed
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span
              aria-hidden
              className="size-3 rounded-[3px] bg-[var(--accent)]"
            />
            Done
          </span>
        </p>
      </div>
    </div>
  );
}
