"use client";

import { useOptimistic, useState, useTransition } from "react";

import { toggleHabitDay } from "@/app/actions";
import { cn } from "@/lib/cn";
import { palette } from "@/lib/colors";
import { CheckIcon, OpenLinkIcon } from "./icons";

type Props = {
  habitId: string;
  habitName: string;
  day: string;
  done: boolean;
  color: string;
  size?: "lg" | "sm";
};

/**
 * The clasp. `data-clasp` + `aria-pressed` drive the chain links in the
 * enclosing `.habit-plate` (and the dashboard hero) via CSS :has(), so the
 * link snaps shut in the same frame as the tap. `data-touched` makes the
 * stamp / pop animations play only after a real tap, never on page load.
 */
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
  const [touched, setTouched] = useState(false);
  const accent = palette(color);

  function toggle() {
    setTouched(true);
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
      data-clasp=""
      data-touched={touched ? "" : undefined}
      className={cn(
        "focus-ring relative grid shrink-0 cursor-pointer place-items-center rounded-[12px] border-[1.5px] transition-[background-color,border-color,color,transform] duration-150 active:scale-95",
        accent.vars,
        size === "lg" ? "size-[52px]" : "size-11",
        optimisticDone
          ? cn("border-transparent bg-[var(--accent)]", accent.onAccent)
          : "border-dashed border-steel bg-transparent text-steel hover:border-solid hover:border-ink-soft hover:text-ink-soft",
        pending && "cursor-progress",
      )}
    >
      {optimisticDone ? (
        <CheckIcon
          strokeWidth={3}
          className={size === "lg" ? "size-6" : "size-5"}
        />
      ) : (
        <OpenLinkIcon className={size === "lg" ? "size-8" : "size-6"} />
      )}
    </button>
  );
}
