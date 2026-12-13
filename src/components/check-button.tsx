"use client";

import { useOptimistic, useTransition } from "react";

import { toggleHabitDay } from "@/app/actions";
import { cn } from "@/lib/cn";
import { palette } from "@/lib/colors";
import { CheckIcon } from "./icons";

type Props = {
  habitId: string;
  habitName: string;
  day: string;
  done: boolean;
  color: string;
  size?: "lg" | "sm";
};

export function CheckButton({
  habitId,
  habitName,
  day,
  done,
  color,
  size = "lg",
}: Props) {
  const [optimisticDone, setOptimisticDone] = useOptimistic(
    done,
    (_previous: boolean, next: boolean) => next,
  );
  const [pending, startTransition] = useTransition();
  const accent = palette(color);

  function toggle() {
    startTransition(async () => {
      setOptimisticDone(!optimisticDone);
      await toggleHabitDay(habitId, day);
    });
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={optimisticDone}
      aria-label={
        optimisticDone
          ? `Mark ${habitName} as not done`
          : `Mark ${habitName} as done`
      }
      className={cn(
        "focus-ring relative grid shrink-0 place-items-center rounded-full border transition-all duration-300 active:scale-90",
        size === "lg" ? "size-14" : "size-11",
        optimisticDone
          ? cn("border-transparent bg-linear-to-br text-white shadow-md", accent.gradient)
          : "border-line bg-card-strong text-ink-soft/40 hover:border-ink/20 hover:text-ink-soft",
        pending && "opacity-90",
      )}
    >
      <CheckIcon
        strokeWidth={3}
        className={cn(
          "transition-all duration-300",
          size === "lg" ? "size-6" : "size-5",
          optimisticDone ? "scale-100 opacity-100" : "scale-75 opacity-30",
        )}
      />
      {optimisticDone && (
        <span className="animate-pop pointer-events-none absolute inset-0 rounded-full ring-2 ring-white/25" />
      )}
    </button>
  );
}
