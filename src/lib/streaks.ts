import { addDays, diffDays, eachDay } from "./dates";

export type StreakStats = {
  /** Consecutive days up to today (or yesterday, if today is still open). */
  currentStreak: number;
  bestStreak: number;
  totalDone: number;
  doneToday: boolean;
  /** True when the streak only survives until midnight. */
  atRisk: boolean;
  /** Completion rate over the last 30 days, 0-100. */
  rate30: number;
  /** Last 7 days, oldest first, ending today. */
  last7: { day: string; done: boolean }[];
  /** Total days since the habit was created (min 1). */
  tracked: number;
};

export function computeStreakStats(
  days: string[],
  today: string,
  createdAtDay?: string,
): StreakStats {
  const done = new Set(days);
  const sorted = [...done].sort();

  let bestStreak = 0;
  let run = 0;
  let previous: string | null = null;
  for (const day of sorted) {
    run = previous && diffDays(previous, day) === 1 ? run + 1 : 1;
    previous = day;
    if (run > bestStreak) bestStreak = run;
  }

  const doneToday = done.has(today);
  let cursor = doneToday ? today : addDays(today, -1);
  let currentStreak = 0;
  while (done.has(cursor)) {
    currentStreak += 1;
    cursor = addDays(cursor, -1);
  }

  const tracked = createdAtDay
    ? Math.max(1, diffDays(createdAtDay, today) + 1)
    : Math.max(1, sorted.length);

  // Only count the days the habit has existed, so a fresh habit that is 3 for 3
  // shows 100% — not 10% because the other 27 days predate it.
  const windowStart = addDays(today, -29);
  const start = createdAtDay && createdAtDay > windowStart ? createdAtDay : windowStart;
  const window = eachDay(start, today);
  const hit30 = window.filter((day) => done.has(day)).length;

  return {
    currentStreak,
    bestStreak,
    totalDone: sorted.length,
    doneToday,
    atRisk: currentStreak > 0 && !doneToday,
    rate30: Math.round((hit30 / Math.max(1, window.length)) * 100),
    last7: eachDay(addDays(today, -6), today).map((day) => ({
      day,
      done: done.has(day),
    })),
    tracked,
  };
}

/** Days where every habit on the board was checked off. */
export function perfectDays(daysByHabit: string[][], today: string): Set<string> {
  if (daysByHabit.length === 0) return new Set();
  const [first, ...rest] = daysByHabit.map((days) => new Set(days));
  const perfect = new Set<string>();
  for (const day of first) {
    if (day > today) continue;
    if (rest.every((set) => set.has(day))) perfect.add(day);
  }
  return perfect;
}

/** Longest run of days where the given set of days are all present. */
export function longestRun(days: Iterable<string>): number {
  const sorted = [...new Set(days)].sort();
  let best = 0;
  let run = 0;
  let previous: string | null = null;
  for (const day of sorted) {
    run = previous && diffDays(previous, day) === 1 ? run + 1 : 1;
    previous = day;
    if (run > best) best = run;
  }
  return best;
}
