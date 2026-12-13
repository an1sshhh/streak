import { and, asc, eq, inArray, isNull, sql } from "drizzle-orm";

import { getDb } from "./db";
import { checkins, habits, meta, type Habit } from "./db/schema";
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

/** Three starters so a fresh install is instantly useful. */
const DEFAULT_HABITS = [
  {
    name: "Smoke-free",
    emoji: "🚭",
    color: "rose",
    intention: "Every day without a cigarette is a day my lungs win.",
    sortOrder: 0,
  },
  {
    name: "No-fap",
    emoji: "🧘",
    color: "violet",
    intention: "Keep the energy for things that actually matter.",
    sortOrder: 1,
  },
  {
    name: "Gym",
    emoji: "🏋️",
    color: "emerald",
    intention: "Show up, especially on the days you don't feel like it.",
    sortOrder: 2,
  },
] as const;

const SEED_KEY = "seeded_at";

/**
 * Populate the three starter habits, exactly once per database — deleting all
 * of them later won't bring them back. Guarded by an advisory lock so two
 * simultaneous first requests can't double-seed.
 */
async function ensureSeeded(): Promise<void> {
  const db = getDb();
  await db.transaction(async (tx) => {
    await tx.execute(sql`select pg_advisory_xact_lock(918273645)`);

    const [alreadySeeded] = await tx
      .select({ key: meta.key })
      .from(meta)
      .where(eq(meta.key, SEED_KEY))
      .limit(1);
    if (alreadySeeded) return;

    const [row] = await tx.select({ count: sql<number>`count(*)::int` }).from(habits);
    if ((row?.count ?? 0) === 0) {
      await tx.insert(habits).values(DEFAULT_HABITS.map((habit) => ({ ...habit })));
    }

    await tx
      .insert(meta)
      .values({ key: SEED_KEY, value: new Date().toISOString() })
      .onConflictDoNothing();
  });
}

export async function getBoard(): Promise<Board> {
  await ensureSeeded();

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
