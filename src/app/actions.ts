"use server";

import { and, eq, sql } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

import {
  clearSessionCookie,
  createAccount,
  currentUserId,
  MAX_PASSWORD_LENGTH,
  MIN_PASSWORD_LENGTH,
  setSessionCookie,
  updatePassword,
  verifyCredentials,
  verifyUserPassword,
} from "@/lib/auth";
import { COLOR_KEYS } from "@/lib/colors";
import { getDb } from "@/lib/db";
import { checkins, habits, notes } from "@/lib/db/schema";
import { todayISO } from "@/lib/dates";
import type { FormState } from "@/lib/form";

const UUID_RE =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const DAY_RE = /^\d{4}-\d{2}-\d{2}$/;

/** True for a real calendar day such as `2026-12-13` (rejects `2026-02-31`). */
function isValidDay(value: string): boolean {
  if (!DAY_RE.test(value)) return false;
  const date = new Date(`${value}T00:00:00.000Z`);
  return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value;
}

/** The signed-in account, or null. Every data action is scoped by it. */
async function guard(): Promise<string | null> {
  return currentUserId();
}

function refresh(habitId?: string): void {
  revalidatePath("/");
  if (habitId && UUID_RE.test(habitId)) revalidatePath(`/h/${habitId}`);
}

/** True when the habit exists and belongs to this account. */
async function ownsHabit(habitId: string, userId: string): Promise<boolean> {
  const [habit] = await getDb()
    .select({ id: habits.id })
    .from(habits)
    .where(and(eq(habits.id, habitId), eq(habits.userId, userId)))
    .limit(1);

  return Boolean(habit);
}

function cleanEmoji(value: FormDataEntryValue | null): string {
  const raw = String(value ?? "").trim();
  // Keep a single grapheme cluster; fall back to a flame.
  const segmenter = new Intl.Segmenter("en", { granularity: "grapheme" });
  const first = raw ? [...segmenter.segment(raw)][0]?.segment : "";
  return first && first.length <= 8 ? first : "🔥";
}

function cleanColor(value: FormDataEntryValue | null): string {
  const raw = String(value ?? "").trim();
  return (COLOR_KEYS as string[]).includes(raw) ? raw : "emerald";
}

function cleanIntention(value: FormDataEntryValue | null): string | null {
  const raw = String(value ?? "").trim();
  return raw ? raw.slice(0, 160) : null;
}

/** Toggle a single habit day on or off. Returns the new state. */
export async function toggleHabitDay(
  habitId: string,
  day: string,
): Promise<{ done: boolean }> {
  const userId = await guard();
  if (!userId) throw new Error("Sign in first.");
  if (!UUID_RE.test(habitId) || !isValidDay(day) || day > todayISO()) {
    return { done: false };
  }

  const db = getDb();
  // A habit of another account (or one that was just deleted) is treated as
  // missing: report the untouched state instead of failing on the foreign key.
  if (!(await ownsHabit(habitId, userId))) return { done: false };

  // Delete first and look at what came back, so two quick taps cannot both
  // see "no row" and each insert.
  const removed = await db
    .delete(checkins)
    .where(and(eq(checkins.habitId, habitId), eq(checkins.day, day)))
    .returning({ id: checkins.id });

  if (removed.length > 0) {
    refresh(habitId);
    return { done: false };
  }

  await db.insert(checkins).values({ habitId, day }).onConflictDoNothing();
  refresh(habitId);
  return { done: true };
}

export async function toggleToday(habitId: string): Promise<{ done: boolean }> {
  return toggleHabitDay(habitId, todayISO());
}

export async function createHabit(
  previous: FormState,
  formData: FormData,
): Promise<FormState> {
  const userId = await guard();
  if (!userId) return { error: "Sign in first.", seq: previous.seq + 1 };

  const name = String(formData.get("name") ?? "").trim();
  if (name.length < 2) {
    return { error: "Give the habit a name.", seq: previous.seq + 1 };
  }
  if (name.length > 60) {
    return { error: "Keep the name under 60 characters.", seq: previous.seq + 1 };
  }

  const db = getDb();
  const [row] = await db
    .select({ next: sql<number>`coalesce(max(${habits.sortOrder}), -1) + 1` })
    .from(habits)
    .where(eq(habits.userId, userId));

  await db.insert(habits).values({
    userId,
    name,
    emoji: cleanEmoji(formData.get("emoji")),
    color: cleanColor(formData.get("color")),
    intention: cleanIntention(formData.get("intention")),
    sortOrder: row?.next ?? 0,
  });

  refresh();
  return { ok: true, seq: previous.seq + 1 };
}

export async function updateHabit(
  previous: FormState,
  formData: FormData,
): Promise<FormState> {
  const userId = await guard();
  if (!userId) return { error: "Sign in first.", seq: previous.seq + 1 };

  const id = String(formData.get("id") ?? "");
  if (!UUID_RE.test(id)) return { error: "Habit not found.", seq: previous.seq + 1 };

  const name = String(formData.get("name") ?? "").trim();
  if (name.length < 2 || name.length > 60) {
    return { error: "Name must be 2-60 characters.", seq: previous.seq + 1 };
  }

  const db = getDb();
  const updated = await db
    .update(habits)
    .set({
      name,
      emoji: cleanEmoji(formData.get("emoji")),
      color: cleanColor(formData.get("color")),
      intention: cleanIntention(formData.get("intention")),
    })
    .where(and(eq(habits.id, id), eq(habits.userId, userId)))
    .returning({ id: habits.id });

  if (updated.length === 0) {
    return { error: "Habit not found.", seq: previous.seq + 1 };
  }

  refresh(id);
  return { ok: true, seq: previous.seq + 1 };
}

export async function deleteHabit(formData: FormData): Promise<void> {
  const userId = await guard();
  if (!userId) return;

  const id = String(formData.get("id") ?? "");
  if (!UUID_RE.test(id)) return;

  await getDb()
    .delete(habits)
    .where(and(eq(habits.id, id), eq(habits.userId, userId)));
  refresh(id);
  redirect("/");
}

export async function saveNote(formData: FormData): Promise<void> {
  const userId = await guard();
  if (!userId) return;

  const habitId = String(formData.get("habitId") ?? "");
  const day = String(formData.get("day") ?? todayISO());
  const note = String(formData.get("note") ?? "").trim().slice(0, 500);

  if (!UUID_RE.test(habitId) || !isValidDay(day) || day > todayISO()) return;
  if (!(await ownsHabit(habitId, userId))) return;

  const db = getDb();
  // Notes live in their own table: writing one must never tick the habit off.
  if (note) {
    await db
      .insert(notes)
      .values({ habitId, day, body: note })
      .onConflictDoUpdate({
        target: [notes.habitId, notes.day],
        set: { body: note },
      });
  } else {
    await db
      .delete(notes)
      .where(and(eq(notes.habitId, habitId), eq(notes.day, day)));
  }

  refresh(habitId);
}

export async function signIn(
  previous: FormState,
  formData: FormData,
): Promise<FormState> {
  const email = String(formData.get("email") ?? "");
  const password = String(formData.get("password") ?? "");
  const seq = previous.seq + 1;

  const userId = await verifyCredentials(email, password);
  if (!userId) {
    return { error: "Email or password is not correct.", seq };
  }

  if (!(await setSessionCookie(userId))) {
    return {
      error: "Sign-in is not available. The server is missing SESSION_SECRET.",
      seq,
    };
  }
  redirect("/");
}

export async function signUp(
  previous: FormState,
  formData: FormData,
): Promise<FormState> {
  const email = String(formData.get("email") ?? "");
  const password = String(formData.get("password") ?? "");
  const confirm = String(formData.get("confirm") ?? "");
  const seq = previous.seq + 1;

  if (password !== confirm) {
    return { error: "The two passwords do not match.", seq };
  }

  const result = await createAccount(email, password);
  if (!result.ok) return { error: result.error, seq };

  const userId = await verifyCredentials(email, password);
  if (!userId) {
    return { error: "Account created. Sign in please.", seq };
  }

  if (!(await setSessionCookie(userId))) {
    return {
      error: "Account created, but the server is missing SESSION_SECRET.",
      seq,
    };
  }
  redirect("/");
}

export async function signOut(): Promise<void> {
  await clearSessionCookie();
  redirect("/login");
}

export async function changePassword(
  previous: FormState,
  formData: FormData,
): Promise<FormState> {
  const seq = previous.seq + 1;
  const userId = await currentUserId();
  if (!userId) return { error: "Sign in first.", seq };

  const current = String(formData.get("current") ?? "");
  const next = String(formData.get("next") ?? "");
  const confirm = String(formData.get("confirm") ?? "");

  if (!(await verifyUserPassword(userId, current))) {
    return { error: "The current password is not correct.", seq };
  }
  if (next.length < MIN_PASSWORD_LENGTH) {
    return {
      error: `Use at least ${MIN_PASSWORD_LENGTH} characters for the new password.`,
      seq,
    };
  }
  if (next.length > MAX_PASSWORD_LENGTH) {
    return { error: "That password is too long.", seq };
  }
  if (next !== confirm) {
    return { error: "The two new passwords do not match.", seq };
  }

  await updatePassword(userId, next);
  revalidatePath("/settings");
  return { ok: true, seq };
}
