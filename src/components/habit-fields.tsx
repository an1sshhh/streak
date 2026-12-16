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
    <div className="flex flex-col gap-5">
      <input type="hidden" name="emoji" value={emoji} />
      <input type="hidden" name="color" value={color} />

      <label className="flex flex-col gap-1.5">
        <span className="field-label">Name</span>
        <input
          name="name"
          required
          minLength={2}
          maxLength={60}
          defaultValue={defaultName}
          autoFocus={autoFocus}
          placeholder="e.g. No smoking"
          className="field"
        />
      </label>

      <div className="flex flex-col gap-1.5">
        <span className="field-label">Icon</span>
        <div className="grid grid-cols-5 gap-1.5 sm:grid-cols-10">
          {EMOJI_CHOICES.map((choice) => (
            <button
              key={choice}
              type="button"
              onClick={() => setEmoji(choice)}
              aria-label={`Use ${choice}`}
              aria-pressed={emoji === choice}
              className={cn(
                "focus-ring grid h-11 cursor-pointer place-items-center rounded-[8px] text-lg transition-colors sm:h-auto sm:aspect-square",
                emoji === choice
                  ? "bg-plate ring-2 ring-ink"
                  : "bg-ink/[0.05] hover:bg-ink/[0.10]",
              )}
            >
              <span aria-hidden>{choice}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <span className="field-label">Colour</span>
        <div className="grid grid-cols-8 gap-2 sm:flex sm:flex-wrap sm:gap-2.5">
          {COLOR_KEYS.map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => setColor(key)}
              aria-label={PALETTE[key].label}
              aria-pressed={color === key}
              className={cn(
                "focus-ring grid aspect-square w-full cursor-pointer place-items-center rounded-full sm:size-9",
                PALETTE[key].swatch,
                PALETTE[key].onAccent,
                color === key && "ring-2 ring-ink ring-offset-2 ring-offset-plate",
              )}
            >
              {color === key && <CheckIcon className="size-4" strokeWidth={3} />}
            </button>
          ))}
        </div>
      </div>

      <label className="flex flex-col gap-1.5">
        <span className="field-label">
          Why it matters <span className="font-normal">(optional)</span>
        </span>
        <textarea
          name="intention"
          rows={2}
          maxLength={160}
          defaultValue={defaultIntention ?? ""}
          placeholder="One line for the hard days"
          className="field"
        />
      </label>
    </div>
  );
}
