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
  /** Solid swatch for pickers. Same as `fill`. */
  swatch: string;
  /** Legacy; unused. Kept so old call sites still compile (flat, no gradient). */
  gradient: string;
  /** Soft accent wash + border (emoji token in pickers). Never a card background. */
  tint: string;
  /** Accent text: streak suffix ("days"), numbers. AA on plate and canvas. */
  text: string;
  /** Solid accent fill: done check button, done heatmap cells. */
  fill: string;
  /** Ring in the accent colour. */
  ring: string;
  /** Sets --accent (light/dark hex) for SVG strokes and arbitrary fills. */
  vars: string;
  /** Glyph colour on top of an accent fill (check marks only, never words). */
  onAccent: string;
};

/** Light fills use -600 (-700 for amber, lime); dark fills use -400. */
const ON_ACCENT = "text-white dark:text-[#0F1114]";

export const PALETTE: Record<ColorKey, Palette> = {
  emerald: {
    label: "Emerald",
    swatch: "bg-emerald-600 dark:bg-emerald-400",
    gradient: "from-emerald-600 to-emerald-600",
    tint: "bg-emerald-600/10 border-emerald-600/25 dark:bg-emerald-400/10 dark:border-emerald-400/25",
    text: "text-emerald-700 dark:text-emerald-300",
    fill: "bg-emerald-600 dark:bg-emerald-400",
    ring: "ring-emerald-600/40 dark:ring-emerald-400/40",
    vars: "[--accent:#059669] dark:[--accent:#34d399]",
    onAccent: ON_ACCENT,
  },
  sky: {
    label: "Sky",
    swatch: "bg-sky-600 dark:bg-sky-400",
    gradient: "from-sky-600 to-sky-600",
    tint: "bg-sky-600/10 border-sky-600/25 dark:bg-sky-400/10 dark:border-sky-400/25",
    text: "text-sky-700 dark:text-sky-300",
    fill: "bg-sky-600 dark:bg-sky-400",
    ring: "ring-sky-600/40 dark:ring-sky-400/40",
    vars: "[--accent:#0284c7] dark:[--accent:#38bdf8]",
    onAccent: ON_ACCENT,
  },
  violet: {
    label: "Violet",
    swatch: "bg-violet-600 dark:bg-violet-400",
    gradient: "from-violet-600 to-violet-600",
    tint: "bg-violet-600/10 border-violet-600/25 dark:bg-violet-400/10 dark:border-violet-400/25",
    text: "text-violet-700 dark:text-violet-300",
    fill: "bg-violet-600 dark:bg-violet-400",
    ring: "ring-violet-600/40 dark:ring-violet-400/40",
    vars: "[--accent:#7c3aed] dark:[--accent:#a78bfa]",
    onAccent: ON_ACCENT,
  },
  rose: {
    // Renders as Tailwind pink: no red in the UI. The stored key stays "rose".
    label: "Rose",
    swatch: "bg-pink-600 dark:bg-pink-400",
    gradient: "from-pink-600 to-pink-600",
    tint: "bg-pink-600/10 border-pink-600/25 dark:bg-pink-400/10 dark:border-pink-400/25",
    text: "text-pink-700 dark:text-pink-300",
    fill: "bg-pink-600 dark:bg-pink-400",
    ring: "ring-pink-600/40 dark:ring-pink-400/40",
    vars: "[--accent:#db2777] dark:[--accent:#f472b6]",
    onAccent: ON_ACCENT,
  },
  amber: {
    label: "Amber",
    swatch: "bg-amber-700 dark:bg-amber-400",
    gradient: "from-amber-700 to-amber-700",
    tint: "bg-amber-700/10 border-amber-700/25 dark:bg-amber-400/10 dark:border-amber-400/25",
    text: "text-amber-800 dark:text-amber-300",
    fill: "bg-amber-700 dark:bg-amber-400",
    ring: "ring-amber-700/40 dark:ring-amber-400/40",
    vars: "[--accent:#b45309] dark:[--accent:#fbbf24]",
    onAccent: ON_ACCENT,
  },
  orange: {
    label: "Orange",
    swatch: "bg-orange-600 dark:bg-orange-400",
    gradient: "from-orange-600 to-orange-600",
    tint: "bg-orange-600/10 border-orange-600/25 dark:bg-orange-400/10 dark:border-orange-400/25",
    text: "text-orange-800 dark:text-orange-300",
    fill: "bg-orange-600 dark:bg-orange-400",
    ring: "ring-orange-600/40 dark:ring-orange-400/40",
    vars: "[--accent:#ea580c] dark:[--accent:#fb923c]",
    onAccent: ON_ACCENT,
  },
  lime: {
    label: "Lime",
    swatch: "bg-lime-700 dark:bg-lime-400",
    gradient: "from-lime-700 to-lime-700",
    tint: "bg-lime-700/10 border-lime-700/25 dark:bg-lime-400/10 dark:border-lime-400/25",
    text: "text-lime-800 dark:text-lime-300",
    fill: "bg-lime-700 dark:bg-lime-400",
    ring: "ring-lime-700/40 dark:ring-lime-400/40",
    vars: "[--accent:#4d7c0f] dark:[--accent:#a3e635]",
    onAccent: ON_ACCENT,
  },
  fuchsia: {
    label: "Fuchsia",
    swatch: "bg-fuchsia-600 dark:bg-fuchsia-400",
    gradient: "from-fuchsia-600 to-fuchsia-600",
    tint: "bg-fuchsia-600/10 border-fuchsia-600/25 dark:bg-fuchsia-400/10 dark:border-fuchsia-400/25",
    text: "text-fuchsia-700 dark:text-fuchsia-300",
    fill: "bg-fuchsia-600 dark:bg-fuchsia-400",
    ring: "ring-fuchsia-600/40 dark:ring-fuchsia-400/40",
    vars: "[--accent:#c026d3] dark:[--accent:#e879f9]",
    onAccent: ON_ACCENT,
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
