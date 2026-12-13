import Link from "next/link";
import { redirect } from "next/navigation";

import { ThemeToggle } from "@/components/theme-toggle";
import { SignUpForm } from "@/components/sign-up-form";
import { FlameIcon, LockIcon } from "@/components/icons";
import { isUnlocked, userCount } from "@/lib/auth";

export const dynamic = "force-dynamic";

export const metadata = { title: "Create account · Streak" };

export default async function SignUpPage() {
  if (await isUnlocked()) redirect("/");
  // Single-user app: once the account exists, only sign-in is open.
  if ((await userCount()) > 0) redirect("/login");

  return (
    <main className="flex min-h-dvh flex-col items-center justify-center px-4 py-10">
      <div className="absolute top-4 right-4">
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
            This tracker takes one account. Make it yours.
          </p>
        </div>

        <div className="surface p-6">
          <SignUpForm />
        </div>

        <p className="mt-5 flex items-center justify-center gap-1.5 text-[11px] text-ink-soft/70">
          <LockIcon className="size-3.5" />
          Already have one?{" "}
          <Link href="/login" className="font-semibold text-ink underline-offset-2 hover:underline">
            Sign in
          </Link>
        </p>
      </div>
    </main>
  );
}
