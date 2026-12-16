import Link from "next/link";

import type { HabitBoardItem } from "@/lib/data";
import { cn } from "@/lib/cn";
import { palette } from "@/lib/colors";
import { todayISO } from "@/lib/dates";
import { CheckButton } from "./check-button";
import { ChevronRightIcon } from "./icons";
import { WeekDots } from "./week-dots";

type Props = {
  item: HabitBoardItem;
  today: string;
  /** Position on the board; links this card to hero link n via data-slot. */
  index: number;
};

export function HabitCard({ item, today, index }: Props) {
  const { habit, stats } = item;
  const accent = palette(habit.color);
  const streak = stats.currentStreak;

  return (
    <article
      data-slot={index}
      className={cn(
        "plate habit-plate group relative flex flex-col gap-4 p-5 transition-colors hover:border-steel/60",
        accent.vars,
      )}
    >
      {/* Row 1: token, name + intention, the clasp */}
      <div className="flex items-start gap-3">
        <div
          aria-hidden
          className="grid size-11 shrink-0 place-items-center rounded-[8px] border border-seam bg-canvas text-2xl"
        >
          {habit.emoji}
        </div>

        <div className="min-w-0 flex-1 pt-0.5">
          <Link
            href={`/h/${habit.id}`}
            className="focus-ring -my-[11px] inline-flex min-h-11 max-w-full items-center gap-1 rounded-[6px]"
          >
            <h3 className="type-name truncate">{habit.name}</h3>
            <ChevronRightIcon className="size-4 shrink-0 text-ink-soft transition-transform group-hover:translate-x-0.5" />
          </Link>
          {habit.intention && (
            <p className="mt-1 line-clamp-2 text-[13px] leading-[1.45] text-ink-soft">
              {habit.intention}
            </p>
          )}
        </div>

        <CheckButton
          habitId={habit.id}
          habitName={habit.name}
          day={today}
          done={stats.doneToday}
          color={habit.color}
        />
      </div>

      {/* Row 2: the streak */}
      <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
        <span className="flex items-baseline gap-1.5">
          <span
            className={cn(
              "type-num-m tabular-nums",
              streak === 0 ? "text-ink-soft" : "text-ink",
            )}
          >
            {streak}
          </span>
          <span
            className={cn(
              "text-[15px] font-medium",
              streak === 0 ? "text-ink-soft" : accent.text,
            )}
          >
            {streak === 1 ? "day" : "days"}
          </span>
        </span>
        <span className="type-label tabular-nums">Best {stats.bestStreak}</span>
        {stats.atRisk ? (
          <span className="fuse-row inline-flex items-center gap-1.5 text-[13px] font-medium text-ember">
            <span className="fuse" aria-hidden />
            Close today
          </span>
        ) : streak === 0 && !stats.doneToday ? (
          <span className="type-label">Start today</span>
        ) : null}
      </div>

      {/* Row 3: the week as a chain. The chain is the divider. */}
      <div className="mt-auto flex items-end justify-between gap-3">
        <WeekDots
          last7={stats.last7}
          today={today}
          color={habit.color}
          since={todayISO(habit.createdAt)}
        />
        <span className="type-label pb-[3px] text-right tabular-nums">
          {stats.rate30}% in 30 days
        </span>
      </div>
    </article>
  );
}
