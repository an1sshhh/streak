/**
 * All "days" in this app are plain `YYYY-MM-DD` strings resolved in a single
 * timezone, so a streak never breaks because a server in UTC rolled over.
 */
export const APP_TIMEZONE = process.env.APP_TIMEZONE?.trim() || "Asia/Kolkata";

export const DAY_MS = 86_400_000;

const isoFormatter = new Intl.DateTimeFormat("en-CA", {
  timeZone: APP_TIMEZONE,
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
});

/** Today's date in the app timezone, e.g. `2026-12-13`. */
export function todayISO(now: Date = new Date()): string {
  const parts = isoFormatter.formatToParts(now);
  const get = (type: Intl.DateTimeFormatPartTypes) =>
    parts.find((part) => part.type === type)?.value ?? "";

  return `${get("year")}-${get("month")}-${get("day")}`;
}

/** `YYYY-MM-DD` -> UTC midnight, so maths is immune to DST shifts. */
export function toUTCDate(day: string): Date {
  return new Date(`${day}T00:00:00.000Z`);
}

export function addDays(day: string, amount: number): string {
  const date = toUTCDate(day);
  date.setUTCDate(date.getUTCDate() + amount);
  return date.toISOString().slice(0, 10);
}

/** 0 = Monday … 6 = Sunday (heatmaps read Monday-first). */
export function weekdayIndex(day: string): number {
  return (toUTCDate(day).getUTCDay() + 6) % 7;
}

export function diffDays(from: string, to: string): number {
  return Math.round((toUTCDate(to).getTime() - toUTCDate(from).getTime()) / DAY_MS);
}

export function eachDay(from: string, to: string): string[] {
  const days: string[] = [];
  for (let day = from; day <= to; day = addDays(day, 1)) {
    days.push(day);
  }
  return days;
}

const longFormatter = new Intl.DateTimeFormat("en-GB", {
  weekday: "long",
  day: "numeric",
  month: "long",
  timeZone: "UTC",
});

const shortFormatter = new Intl.DateTimeFormat("en-GB", {
  weekday: "short",
  day: "numeric",
  month: "short",
  timeZone: "UTC",
});

/** "Saturday, 13 December" */
export function formatLongDay(day: string): string {
  return longFormatter.format(toUTCDate(day));
}

/** "Sat, 13 Dec" */
export function formatShortDay(day: string): string {
  return shortFormatter.format(toUTCDate(day));
}

const WEEKDAY_INITIALS = ["M", "T", "W", "T", "F", "S", "S"] as const;
const WEEKDAY_SHORT = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"] as const;

export function weekdayInitial(index: number): string {
  return WEEKDAY_INITIALS[index] ?? "";
}

export function weekdayShort(index: number): string {
  return WEEKDAY_SHORT[index] ?? "";
}

/** Start of the current week (Monday). */
export function startOfWeek(day: string): string {
  return addDays(day, -weekdayIndex(day));
}
