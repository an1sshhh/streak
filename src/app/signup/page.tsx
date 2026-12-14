import Link from "next/link";
import { redirect } from "next/navigation";

import { ThemeToggle } from "@/components/theme-toggle";
import { SignUpForm } from "@/components/sign-up-form";
import { FlameIcon, LockIcon } from "@/components/icons";
import { isSessionConfigured, isUnlocked } from "@/lib/auth";

export const dynamic = "force-dynamic";

export const metadata = { title: "Create account · Streak" };

export default async function SignUpPage() {
  if (await isUnlocked()) redirect("/");

  return (
    <main className="relative flex min-h-dvh flex-col items-center justify-center px-4 py-16">
      <div className="fixed top-4 right-4 z-20">
        <ThemeToggle />
      </div>

      <div className="animate-rise w-full max-w-sm">
        <div className="mb-6 flex flex-col items-center text-center">
          <span className="grid size-14 place-items-center rounded-3xl bg-linear-to-br from-indigo-500 via-violet-500 to-rose-500 text-white shadow-xl shadow-indigo-500/25">
            <FlameIcon className="size-7" />
          </span>
          <h1 className="mt-4 text-xl font-semibold tracking-tight">
            Create your account
          </h1>
          <p className="mt-1 text-xs text-ink-soft">
            Your habits and streaks stay private to you.
          </p>
        </div>

        {!isSessionConfigured() && (
          <p className="mb-4 rounded-2xl border border-amber-500/40 bg-amber-500/10 px-3 py-2 text-center text-[11px] leading-relaxed text-amber-700 dark:text-amber-300">
            Server setup: SESSION_SECRET is not set. Sign-up cannot finish until
            the owner adds it.
          </p>
        )}

        <div className="surface p-6">
          <SignUpForm />
        </div>

        <p className="mt-5 text-center text-xs text-ink-soft">
          Already have an account?{" "}
          <Link
            href="/login"
            className="focus-ring rounded font-semibold text-ink underline-offset-4 hover:underline"
          >
            Sign in
          </Link>
        </p>

        <p className="mt-3 flex items-center justify-center gap-1.5 text-[11px] text-ink-soft/70">
          <LockIcon className="size-3.5 shrink-0" />
          Your password is stored as a hash, never as plain text.
        </p>
      </div>
    </main>
  );
}
