/**
 * Habit accent colours. Keys are stored in the database, the class strings are
 * written out in full so Tailwind can see them at build time.
 */
export type ColorKey =
  | "emerald"
  | "sky"
  | "violet"
  | "rose"
  | "amber"
  | "orange"
  | "lime"
  | "fuchsia";

export type Palette = {
  label: string;
  /** Solid swatch, used for pickers. */
  swatch: string;
  /** Gradient for hero accents. */
  gradient: string;
  /** Soft tinted background + border, used on cards. */
  tint: string;
  /** Text colour for numbers and labels. */
  text: string;
  /** Heatmap / dot fill. */
  fill: string;
  /** Ring around the checked toggle. */
  ring: string;
};

export const PALETTE: Record<ColorKey, Palette> = {
  emerald: {
    label: "Emerald",
    swatch: "bg-emerald-500",
    gradient: "from-emerald-400 to-teal-500",
    tint: "bg-emerald-500/10 border-emerald-500/20",
    text: "text-emerald-700 dark:text-emerald-300",
    fill: "bg-emerald-500 dark:bg-emerald-400",
    ring: "ring-emerald-500/40",
  },
  sky: {
    label: "Sky",
    swatch: "bg-sky-500",
    gradient: "from-sky-400 to-blue-500",
    tint: "bg-sky-500/10 border-sky-500/20",
    text: "text-sky-700 dark:text-sky-300",
    fill: "bg-sky-500 dark:bg-sky-400",
    ring: "ring-sky-500/40",
  },
  violet: {
    label: "Violet",
    swatch: "bg-violet-500",
    gradient: "from-violet-400 to-purple-500",
    tint: "bg-violet-500/10 border-violet-500/20",
    text: "text-violet-700 dark:text-violet-300",
    fill: "bg-violet-500 dark:bg-violet-400",
    ring: "ring-violet-500/40",
  },
  rose: {
    label: "Rose",
    swatch: "bg-rose-500",
    gradient: "from-rose-400 to-pink-500",
    tint: "bg-rose-500/10 border-rose-500/20",
    text: "text-rose-700 dark:text-rose-300",
    fill: "bg-rose-500 dark:bg-rose-400",
    ring: "ring-rose-500/40",
  },
  amber: {
    label: "Amber",
    swatch: "bg-amber-500",
    gradient: "from-amber-400 to-orange-500",
    tint: "bg-amber-500/10 border-amber-500/20",
    text: "text-amber-700 dark:text-amber-300",
    fill: "bg-amber-500 dark:bg-amber-400",
    ring: "ring-amber-500/40",
  },
  orange: {
    label: "Orange",
    swatch: "bg-orange-500",
    gradient: "from-orange-400 to-red-500",
    tint: "bg-orange-500/10 border-orange-500/20",
    text: "text-orange-700 dark:text-orange-300",
    fill: "bg-orange-500 dark:bg-orange-400",
    ring: "ring-orange-500/40",
  },
  lime: {
    label: "Lime",
    swatch: "bg-lime-500",
    gradient: "from-lime-400 to-green-500",
    tint: "bg-lime-500/10 border-lime-500/20",
    text: "text-lime-700 dark:text-lime-300",
    fill: "bg-lime-500 dark:bg-lime-400",
    ring: "ring-lime-500/40",
  },
  fuchsia: {
    label: "Fuchsia",
    swatch: "bg-fuchsia-500",
    gradient: "from-fuchsia-400 to-purple-500",
    tint: "bg-fuchsia-500/10 border-fuchsia-500/20",
    text: "text-fuchsia-700 dark:text-fuchsia-300",
    fill: "bg-fuchsia-500 dark:bg-fuchsia-400",
    ring: "ring-fuchsia-500/40",
  },
};

export const COLOR_KEYS = Object.keys(PALETTE) as ColorKey[];

export function palette(key: string): Palette {
  return PALETTE[key as ColorKey] ?? PALETTE.emerald;
}

/** Emoji suggestions for the habit picker. */
export const EMOJI_CHOICES = [
  "🚭",
  "🧘",
  "🏋️",
  "💪",
  "🏃",
  "🚶",
  "📖",
  "💧",
  "🥗",
  "😴",
  "🧠",
  "🎯",
  "🔥",
  "🌱",
  "✍️",
  "🎸",
  "🧹",
  "💰",
  "📵",
  "☀️",
] as const;
