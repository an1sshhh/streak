import {
  createHmac,
  randomBytes,
  scryptSync,
  timingSafeEqual,
} from "node:crypto";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { eq, sql } from "drizzle-orm";

import { getDb } from "./db";
import { users } from "./db/schema";

/** Cookie that stores the signed "signed-in" token. */
export const SESSION_COOKIE = "streak_session";
const SESSION_MAX_AGE = 60 * 60 * 24 * 30; // 30 days

const EMAIL_RE = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
export const MIN_PASSWORD_LENGTH = 8;
export const MAX_PASSWORD_LENGTH = 200;
const MAX_EMAIL_LENGTH = 254;

function secret(): string {
  return (
    process.env.SESSION_SECRET?.trim() ||
    // Local fallback only. Set SESSION_SECRET in production.
    "streak-local-dev-secret"
  );
}

function sign(value: string): string {
  return createHmac("sha256", secret()).update(value).digest("hex");
}

function equals(a: string, b: string): boolean {
  const bufferA = Buffer.from(a);
  const bufferB = Buffer.from(b);
  if (bufferA.length !== bufferB.length) return false;
  return timingSafeEqual(bufferA, bufferB);
}

/** `scrypt$salt$hash` — the stored form of a password. */
export function hashPassword(password: string): string {
  const salt = randomBytes(16).toString("hex");
  const hash = scryptSync(password, salt, 64).toString("hex");
  return `scrypt$${salt}$${hash}`;
}

function verifyPassword(password: string, stored: string): boolean {
  const [scheme, salt, hash] = stored.split("$");
  if (scheme !== "scrypt" || !salt || !hash) return false;
  const expected = Buffer.from(hash, "hex");
  const actual = scryptSync(password, salt, expected.length);
  return expected.length === actual.length && timingSafeEqual(expected, actual);
}

/**
 * Compared against when the email is unknown, so a wrong email takes as long
 * as a wrong password. This keeps the response time flat.
 */
const DUMMY_HASH = hashPassword(randomBytes(16).toString("hex"));

export function normalizeEmail(email: string): string {
  return email.trim().toLowerCase();
}

export function isValidEmail(email: string): boolean {
  return EMAIL_RE.test(email);
}

export async function userCount(): Promise<number> {
  const db = getDb();
  const [row] = await db.select({ count: sql<number>`count(*)::int` }).from(users);
  return row?.count ?? 0;
}

/**
 * Create the one allowed account. Returns an error instead of throwing so the
 * sign-up form can show it.
 */
export async function createAccount(
  email: string,
  password: string,
): Promise<{ ok: true } | { ok: false; error: string }> {
  const normalized = normalizeEmail(email);
  if (normalized.length > MAX_EMAIL_LENGTH || !isValidEmail(normalized)) {
    return { ok: false, error: "Enter a valid email address." };
  }
  if (password.length < MIN_PASSWORD_LENGTH) {
    return {
      ok: false,
      error: `Use at least ${MIN_PASSWORD_LENGTH} characters.`,
    };
  }
  if (password.length > MAX_PASSWORD_LENGTH) {
    return { ok: false, error: "That password is too long." };
  }

  const db = getDb();
  // The lock makes the "only one account" check safe against two sign-ups
  // that arrive at the same moment.
  return db.transaction(async (tx) => {
    await tx.execute(sql`select pg_advisory_xact_lock(918273646)`);

    const [row] = await tx
      .select({ count: sql<number>`count(*)::int` })
      .from(users);
    if ((row?.count ?? 0) > 0) {
      return {
        ok: false as const,
        error: "An account already exists. Sign in instead.",
      };
    }

    await tx
      .insert(users)
      .values({ email: normalized, passwordHash: hashPassword(password) })
      .onConflictDoNothing();

    return { ok: true as const };
  });
}

/** Returns the user id when the email and password match, else null. */
export async function verifyCredentials(
  email: string,
  password: string,
): Promise<string | null> {
  const db = getDb();
  const [user] = await db
    .select({ id: users.id, passwordHash: users.passwordHash })
    .from(users)
    .where(eq(users.email, normalizeEmail(email)))
    .limit(1);

  if (!user) {
    verifyPassword(password, DUMMY_HASH);
    return null;
  }
  return verifyPassword(password, user.passwordHash) ? user.id : null;
}

export async function getAccount(): Promise<{ id: string; email: string } | null> {
  const userId = await currentUserId();
  if (!userId) return null;

  const db = getDb();
  const [user] = await db
    .select({ id: users.id, email: users.email })
    .from(users)
    .where(eq(users.id, userId))
    .limit(1);

  return user ?? null;
}

export async function updatePassword(userId: string, password: string): Promise<void> {
  await getDb()
    .update(users)
    .set({ passwordHash: hashPassword(password) })
    .where(eq(users.id, userId));
}

export async function verifyUserPassword(
  userId: string,
  password: string,
): Promise<boolean> {
  const db = getDb();
  const [user] = await db
    .select({ passwordHash: users.passwordHash })
    .from(users)
    .where(eq(users.id, userId))
    .limit(1);

  if (!user) return false;
  return verifyPassword(password, user.passwordHash);
}

function sessionToken(userId: string): string {
  return sign(`user:${userId}`);
}

/**
 * Read the signed cookie and return the user id it belongs to. The account
 * must still exist, so deleting the row ends every open session.
 */
export async function currentUserId(): Promise<string | null> {
  const jar = await cookies();
  const raw = jar.get(SESSION_COOKIE)?.value;
  if (!raw) return null;

  const index = raw.lastIndexOf(".");
  if (index <= 0) return null;

  const userId = raw.slice(0, index);
  const signature = raw.slice(index + 1);
  if (!equals(signature, sessionToken(userId))) return null;

  const db = getDb();
  const [user] = await db
    .select({ id: users.id })
    .from(users)
    .where(eq(users.id, userId))
    .limit(1);

  return user?.id ?? null;
}

export async function isUnlocked(): Promise<boolean> {
  return (await currentUserId()) !== null;
}

/** Server-side guard used by every page that shows habit data. */
export async function requireUnlocked(): Promise<void> {
  if (!(await isUnlocked())) redirect("/login");
}

export async function setSessionCookie(userId: string): Promise<void> {
  const jar = await cookies();
  jar.set(SESSION_COOKIE, `${userId}.${sessionToken(userId)}`, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: SESSION_MAX_AGE,
  });
}

export async function clearSessionCookie(): Promise<void> {
  const jar = await cookies();
  jar.delete(SESSION_COOKIE);
}
