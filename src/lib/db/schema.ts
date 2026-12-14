import {
  date,
  index,
  integer,
  pgTable,
  text,
  timestamp,
  uniqueIndex,
  uuid,
} from "drizzle-orm/pg-core";

/**
 * An account that owns a tracker. The app allows many accounts; each one sees
 * only its own habits, check-ins and notes.
 */
export const users = pgTable(
  "users",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    /** Stored lowercased so sign-in is case-insensitive. */
    email: text("email").notNull(),
    /** `scrypt$salt$hash` — never the plain password. */
    passwordHash: text("password_hash").notNull(),
    createdAt: timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
  },
  (table) => [uniqueIndex("users_email_unique").on(table.email)],
);

/**
 * A habit you want to keep (or quit). Each habit gets one check-in per day —
 * showing up and ticking it off is what builds the streak.
 */
export const habits = pgTable(
  "habits",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    /** The account that owns this habit. */
    userId: uuid("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    name: text("name").notNull(),
    emoji: text("emoji").notNull().default("🔥"),
    /** Palette key, see src/lib/colors.ts */
    color: text("color").notNull().default("emerald"),
    /** The "why" — shown on the habit card. */
    intention: text("intention"),
    sortOrder: integer("sort_order").notNull().default(0),
    createdAt: timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
    archivedAt: timestamp("archived_at", { withTimezone: true }),
  },
  (table) => [
    index("habits_user_sort_idx").on(
      table.userId,
      table.sortOrder,
      table.createdAt,
    ),
  ],
);

/**
 * One row per completed day. `day` is a plain `YYYY-MM-DD` string resolved in
 * the app timezone (see src/lib/dates.ts), so streaks never drift across DST
 * or server regions.
 */
export const checkins = pgTable(
  "checkins",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    habitId: uuid("habit_id")
      .notNull()
      .references(() => habits.id, { onDelete: "cascade" }),
    day: date("day", { mode: "string" }).notNull(),
    createdAt: timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
  },
  (table) => [
    uniqueIndex("checkins_habit_day_unique").on(table.habitId, table.day),
    index("checkins_day_idx").on(table.day),
  ],
);

/**
 * A reflection for one `(habit, day)` pair. Kept apart from `checkins` so
 * writing a note never counts as ticking the habit off.
 */
export const notes = pgTable(
  "notes",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    habitId: uuid("habit_id")
      .notNull()
      .references(() => habits.id, { onDelete: "cascade" }),
    day: date("day", { mode: "string" }).notNull(),
    body: text("body").notNull(),
    createdAt: timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
  },
  (table) => [uniqueIndex("notes_habit_day_unique").on(table.habitId, table.day)],
);

export type Habit = typeof habits.$inferSelect;
export type NewHabit = typeof habits.$inferInsert;
export type Checkin = typeof checkins.$inferSelect;
export type Note = typeof notes.$inferSelect;
export type User = typeof users.$inferSelect;
