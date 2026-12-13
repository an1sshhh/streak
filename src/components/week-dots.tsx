import { cn } from "@/lib/cn";
import { palette } from "@/lib/colors";
import { formatShortDay, weekdayIndex, weekdayInitial } from "@/lib/dates";
import { CheckIcon } from "./icons";

type Props = {
  last7: { day: string; done: boolean }[];
  today: string;
  color: string;
};

export function WeekDots({ last7, today, color }: Props) {
  const accent = palette(color);

  return (
    <div className="flex items-center gap-1">
      {last7.map(({ day, done }, index) => (
        <span
          key={day}
          title={`${formatShortDay(day)}${done ? " · done" : ""}`}
          style={done ? { animationDelay: `${index * 40}ms` } : undefined}
          className={cn(
            "grid size-6 place-items-center rounded-lg text-[10px] font-semibold transition-colors",
            done && "animate-pop",
            done
              ? cn("text-white shadow-sm", accent.fill)
              : day === today
                ? "border border-dashed border-ink/25 text-ink-soft/70"
                : "bg-ink/[0.05] text-ink-soft/60 dark:bg-white/[0.06]",
          )}
        >
          {done ? (
            <CheckIcon className="size-3" strokeWidth={3.2} />
          ) : (
            weekdayInitial(weekdayIndex(day))
          )}
        </span>
      ))}
    </div>
  );
}
