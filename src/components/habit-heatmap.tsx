"use client";

import { useOptimistic, useTransition } from "react";

import { toggleHabitDay } from "@/app/actions";
import { cn } from "@/lib/cn";
import { palette } from "@/lib/colors";
import { formatShortDay } from "@/lib/dates";
import { buildHeatmap } from "@/lib/heatmap";

type Props = {
  habitId: string;
  days: string[];
  today: string;
  color: string;
  weeks?: number;
};

const WEEKDAY_LABELS = ["M", "", "W", "", "F", "", "S"] as const;

export function HabitHeatmap({
  habitId,
  days,
  today,
  color,
  weeks = 13,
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

  function toggle(day: string, done: boolean) {
    startTransition(async () => {
      applyToggle({ day, done });
      await toggleHabitDay(habitId, day);
    });
  }

  return (
    <div className="flex flex-col gap-3">
      <div className="mx-auto flex w-full max-w-md items-stretch gap-2">
        <div className="grid shrink-0 grid-rows-[repeat(7,minmax(0,1fr))] gap-1 text-[9px] font-medium text-ink-soft/60">
          {WEEKDAY_LABELS.map((label, index) => (
            <span
              key={index}
              className="flex items-center justify-end leading-none"
            >
              {label}
            </span>
          ))}
        </div>

        <div className="grid min-w-0 flex-1 grid-flow-col auto-cols-fr grid-rows-[repeat(7,minmax(0,1fr))] gap-1">
          {grid.map((week, weekIndex) =>
            week.cells.map((cell, cellIndex) => {
              const delay = Math.min(weekIndex * 7 + cellIndex, 42) * 6;
              return cell.future ? (
                <span
                  key={cell.day}
                  className="aspect-square w-full rounded-[3px] border border-dashed border-line"
                />
              ) : (
                <button
                  key={cell.day}
                  type="button"
                  onClick={() => toggle(cell.day, !cell.done)}
                  title={`${formatShortDay(cell.day)}${cell.done ? " · done" : ""}`}
                  aria-label={`${formatShortDay(cell.day)}: ${cell.done ? "mark as not done" : "mark as done"}`}
                  aria-pressed={cell.done}
                  style={{ animationDelay: `${delay}ms` }}
                  className={cn(
                    "animate-cell aspect-square w-full rounded-[3px] transition hover:scale-110 hover:ring-1 hover:ring-ink/30",
                    cell.done
                      ? accent.fill
                      : "bg-ink/[0.06] dark:bg-white/[0.08]",
                  )}
                />
              );
            }),
          )}
        </div>
      </div>

      <div className="flex items-center justify-between text-[10px] text-ink-soft/70">
        <span>Last {weeks} weeks · tap a square to fix a day</span>
        <span className="flex items-center gap-1">
          less
          <span className="size-2.5 rounded-[2px] bg-ink/[0.06] dark:bg-white/[0.08]" />
          <span className={cn("size-2.5 rounded-[2px]", accent.fill)} />
          more
        </span>
      </div>
    </div>
  );
}
