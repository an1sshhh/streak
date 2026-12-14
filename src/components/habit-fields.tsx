"use client";

import { useState } from "react";

import { cn } from "@/lib/cn";
import { COLOR_KEYS, EMOJI_CHOICES, PALETTE } from "@/lib/colors";
import { CheckIcon } from "./icons";

type Props = {
  defaultName?: string;
  defaultEmoji?: string;
  defaultColor?: string;
  defaultIntention?: string | null;
  autoFocus?: boolean;
};

const inputClass =
  "w-full rounded-2xl border border-line bg-card-strong px-4 py-3 text-sm text-ink outline-none transition placeholder:text-ink-soft/60 focus:border-indigo-400/60 focus:ring-4 focus:ring-indigo-500/10";

export function HabitFields({
  defaultName = "",
  defaultEmoji = "🔥",
  defaultColor = "emerald",
  defaultIntention = "",
  autoFocus = false,
}: Props) {
  const [emoji, setEmoji] = useState(defaultEmoji);
  const [color, setColor] = useState(
    COLOR_KEYS.includes(defaultColor as (typeof COLOR_KEYS)[number])
      ? defaultColor
      : "emerald",
  );

  return (
    <div className="flex flex-col gap-4">
      <input type="hidden" name="emoji" value={emoji} />
      <input type="hidden" name="color" value={color} />

      <label className="flex flex-col gap-1.5">
        <span className="text-xs font-semibold tracking-wide text-ink-soft uppercase">
          Habit
        </span>
        <input
          name="name"
          required
          minLength={2}
          maxLength={60}
          defaultValue={defaultName}
          autoFocus={autoFocus}
          placeholder="e.g. Walk 30 minutes"
          className={inputClass}
        />
      </label>

      <div className="flex flex-col gap-1.5">
        <span className="text-xs font-semibold tracking-wide text-ink-soft uppercase">
          Icon
        </span>
        <div className="grid grid-cols-8 gap-1.5 sm:grid-cols-10">
          {EMOJI_CHOICES.map((choice) => (
            <button
              key={choice}
              type="button"
              onClick={() => setEmoji(choice)}
              aria-label={`Use ${choice}`}
              aria-pressed={emoji === choice}
              className={cn(
                "grid aspect-square place-items-center rounded-xl text-lg transition",
                emoji === choice
                  ? "bg-indigo-500/15 ring-2 ring-indigo-500/50"
                  : "bg-ink/[0.04] hover:bg-ink/[0.08] dark:bg-white/[0.06] dark:hover:bg-white/[0.1]",
              )}
            >
              <span aria-hidden>{choice}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <span className="text-xs font-semibold tracking-wide text-ink-soft uppercase">
          Accent
        </span>
        <div className="flex flex-wrap gap-2">
          {COLOR_KEYS.map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => setColor(key)}
              aria-label={PALETTE[key].label}
              aria-pressed={color === key}
              className={cn(
                "grid size-8 place-items-center rounded-full text-white transition",
                PALETTE[key].swatch,
                color === key
                  ? "ring-2 ring-offset-2 ring-offset-card-strong ring-ink/40"
                  : "opacity-80 hover:opacity-100",
              )}
            >
              {color === key && <CheckIcon className="size-4" strokeWidth={3} />}
            </button>
          ))}
        </div>
      </div>

      <label className="flex flex-col gap-1.5">
        <span className="text-xs font-semibold tracking-wide text-ink-soft uppercase">
          Why it matters <span className="normal-case opacity-60">(optional)</span>
        </span>
        <textarea
          name="intention"
          rows={2}
          maxLength={160}
          defaultValue={defaultIntention ?? ""}
          placeholder="One line to remind yourself on a hard day"
          className={cn(inputClass, "resize-none")}
        />
      </label>
    </div>
  );
}
