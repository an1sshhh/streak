import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

/** Cookie that stores the signed "unlocked" token. */
export const SESSION_COOKIE = "streak_unlock";
const SESSION_MAX_AGE = 60 * 60 * 24 * 365; // one year — it's your phone, after all.

/** Locking is opt-in: set APP_PASSCODE to protect a public deployment. */
export function passcode(): string | null {
  const value = process.env.APP_PASSCODE?.trim();
  return value ? value : null;
}

export function authEnabled(): boolean {
  return passcode() !== null;
}

function secret(): string {
  return (
    process.env.SESSION_SECRET?.trim() ||
    `streak-tracker:${passcode() ?? "local"}`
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

export function sessionToken(): string {
  return sign(`unlocked:${passcode() ?? ""}`);
}

export function isPasscode(input: string): boolean {
  const expected = passcode();
  if (!expected) return true;
  return equals(input.trim(), expected);
}

export async function isUnlocked(): Promise<boolean> {
  if (!authEnabled()) return true;
  const jar = await cookies();
  const token = jar.get(SESSION_COOKIE)?.value;
  if (!token) return false;
  return equals(token, sessionToken());
}

/** Server-side guard used by every page that shows habit data. */
export async function requireUnlocked(): Promise<void> {
  if (!(await isUnlocked())) redirect("/login");
}

export async function setUnlockedCookie(): Promise<void> {
  const jar = await cookies();
  jar.set(SESSION_COOKIE, sessionToken(), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: SESSION_MAX_AGE,
  });
}

export async function clearUnlockedCookie(): Promise<void> {
  const jar = await cookies();
  jar.delete(SESSION_COOKIE);
}
