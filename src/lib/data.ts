import { and, asc, desc, eq, inArray, isNull } from "drizzle-orm";

import { getDb } from "./db";
import { checkins, habits, notes, type Habit } from "./db/schema";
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
 * The database starts empty on purpose. Nothing is seeded: each account adds
 * its own habits from the dashboard.
 */
export async function getBoard(userId: string): Promise<Board> {
  const db = getDb();
  const today = todayISO();

  const rows = await db
    .select()
    .from(habits)
    .where(and(eq(habits.userId, userId), isNull(habits.archivedAt)))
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

export async function getHabitById(
  id: string,
  userId: string,
): Promise<HabitBoardItem | null> {
  const db = getDb();
  const [habit] = await db
    .select()
    .from(habits)
    .where(and(eq(habits.id, id), eq(habits.userId, userId)))
    .limit(1);
  if (!habit) return null;

  const entries = await db
    .select({ day: checkins.day })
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

export async function getHabitNotes(
  id: string,
  userId: string,
): Promise<HabitNote[]> {
  const db = getDb();
  // The join keeps one account from reading another account's notes, even if
  // the habit id is guessed.
  return db
    .select({ day: notes.day, note: notes.body })
    .from(notes)
    .innerJoin(habits, eq(notes.habitId, habits.id))
    .where(and(eq(notes.habitId, id), eq(habits.userId, userId)))
    .orderBy(desc(notes.day))
    .limit(12);
}
