import { and, asc, eq, inArray, isNull, sql } from "drizzle-orm";

import { getDb } from "./db";
import { checkins, habits, type Habit } from "./db/schema";
import { todayISO } from "./dates";
import { computeStreakStats, longestRun, perfectDays, type StreakStats } from "./streaks";

export type HabitBoardItem = {
  habit: Habit;
  stats: StreakStats;
  days: string[];
};

export type BoardSummary = {
  perfectDays: number;
  perfectThisMonth: number;
  bestPerfectRun: number;
  totalCheckins: number;
  longestCurrentStreak: number;
};

export type Board = {
  today: string;
  items: HabitBoardItem[];
  summary: BoardSummary;
};

/**
 * The database starts empty on purpose. Nothing is seeded: you add your own
 * habits from the dashboard.
 */
export async function getBoard(): Promise<Board> {
  const db = getDb();
  const today = todayISO();

  const rows = await db
    .select()
    .from(habits)
    .where(isNull(habits.archivedAt))
    .orderBy(asc(habits.sortOrder), asc(habits.createdAt));

  const ids = rows.map((habit) => habit.id);
  const entries = ids.length
    ? await db
        .select({ habitId: checkins.habitId, day: checkins.day })
        .from(checkins)
        .where(inArray(checkins.habitId, ids))
        .orderBy(asc(checkins.day))
    : [];

  const daysByHabit = new Map<string, string[]>();
  for (const entry of entries) {
    const list = daysByHabit.get(entry.habitId) ?? [];
    list.push(entry.day);
    daysByHabit.set(entry.habitId, list);
  }

  const items: HabitBoardItem[] = rows.map((habit) => {
    const days = daysByHabit.get(habit.id) ?? [];
    return {
      habit,
      days,
      stats: computeStreakStats(days, today, todayISO(habit.createdAt)),
    };
  });

  const perfect = perfectDays(
    items.map((item) => item.days),
    today,
  );
  const monthPrefix = today.slice(0, 7);

  return {
    today,
    items,
    summary: {
      perfectDays: perfect.size,
      perfectThisMonth: [...perfect].filter((day) => day.startsWith(monthPrefix)).length,
      bestPerfectRun: longestRun(perfect),
      totalCheckins: entries.length,
      longestCurrentStreak: items.reduce(
        (max, item) => Math.max(max, item.stats.currentStreak),
        0,
      ),
    },
  };
}

export async function getHabitById(id: string): Promise<HabitBoardItem | null> {
  const db = getDb();
  const [habit] = await db.select().from(habits).where(eq(habits.id, id)).limit(1);
  if (!habit) return null;

  const entries = await db
    .select({ day: checkins.day, note: checkins.note })
    .from(checkins)
    .where(eq(checkins.habitId, habit.id))
    .orderBy(asc(checkins.day));

  const days = entries.map((entry) => entry.day);
  const today = todayISO();

  return {
    habit,
    days,
    stats: computeStreakStats(days, today, todayISO(habit.createdAt)),
  };
}

export type HabitNote = { day: string; note: string };

export async function getHabitNotes(id: string): Promise<HabitNote[]> {
  const db = getDb();
  const rows = await db
    .select({ day: checkins.day, note: checkins.note })
    .from(checkins)
    .where(and(eq(checkins.habitId, id), sql`${checkins.note} is not null`))
    .orderBy(sql`${checkins.day} desc`)
    .limit(12);

  return rows
    .filter((row): row is { day: string; note: string } => Boolean(row.note))
    .map((row) => ({ day: row.day, note: row.note }));
}
