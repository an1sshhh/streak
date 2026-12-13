import Link from "next/link";

import type { HabitBoardItem } from "@/lib/data";
import { cn } from "@/lib/cn";
import { palette } from "@/lib/colors";
import { CheckButton } from "./check-button";
import { ChevronRightIcon, FlameIcon } from "./icons";
import { WeekDots } from "./week-dots";

type Props = {
  item: HabitBoardItem;
  today: string;
  index: number;
};

export function HabitCard({ item, today, index }: Props) {
  const { habit, stats } = item;
  const accent = palette(habit.color);

  return (
    <article
      className="surface animate-rise group relative flex flex-col gap-4 overflow-hidden p-5 transition hover:border-ink/15 hover:shadow-lg hover:shadow-black/[0.04] sm:p-6"
      style={{ animationDelay: `${Math.min(index, 6) * 60}ms` }}
    >
      <span
        aria-hidden
        className={cn(
          "pointer-events-none absolute -top-16 -right-14 size-40 rounded-full bg-linear-to-br opacity-15 blur-2xl transition-opacity duration-500 group-hover:opacity-30",
          accent.gradient,
        )}
      />

      <div className="relative flex items-start gap-3.5">
        <div
          className={cn(
            "grid size-12 shrink-0 place-items-center rounded-2xl border text-2xl",
            accent.tint,
          )}
        >
          <span aria-hidden>{habit.emoji}</span>
        </div>

        <div className="min-w-0 flex-1">
          <Link
            href={`/h/${habit.id}`}
            className="focus-ring inline-flex max-w-full items-center gap-1 rounded-lg"
          >
            <h3 className="truncate text-[17px] font-semibold tracking-tight">
              {habit.name}
            </h3>
            <ChevronRightIcon className="size-4 shrink-0 text-ink-soft/40 transition group-hover:translate-x-0.5 group-hover:text-ink-soft" />
          </Link>

          <div className="mt-1.5 flex flex-wrap items-center gap-1.5 text-[11px] text-ink-soft">
            <span
              className={cn(
                "inline-flex items-center gap-1 rounded-full border px-2 py-0.5 font-semibold",
                stats.currentStreak > 0
                  ? cn(accent.tint, accent.text)
                  : "border-line text-ink-soft",
              )}
            >
              <FlameIcon
                className={cn(
                  "size-3.5",
                  stats.currentStreak > 0 && "animate-flame",
                )}
              />
              {stats.currentStreak} day{stats.currentStreak === 1 ? "" : "s"}
            </span>
            <span className="tabular-nums">best {stats.bestStreak}</span>
            {stats.atRisk && (
              <span className="font-medium text-amber-600 dark:text-amber-400">
                today pending
              </span>
            )}
          </div>
        </div>

        <CheckButton
          habitId={habit.id}
          habitName={habit.name}
          day={today}
          done={stats.doneToday}
          color={habit.color}
        />
      </div>

      {habit.intention && (
        <p className="relative line-clamp-2 text-[13px] leading-relaxed text-ink-soft">
          {habit.intention}
        </p>
      )}

      <div className="relative mt-auto flex items-center justify-between gap-2 border-t border-line pt-3.5">
        <WeekDots last7={stats.last7} today={today} color={habit.color} />
        <span className="text-[11px] font-medium tabular-nums text-ink-soft/70">
          {stats.rate30}% · 30d
        </span>
      </div>
    </article>
  );
}
