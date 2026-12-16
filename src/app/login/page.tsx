import Link from "next/link";
import { redirect } from "next/navigation";

import { Chain } from "@/components/chain";
import { ChainMarkIcon, LockIcon } from "@/components/icons";
import { SignInForm } from "@/components/sign-in-form";
import { ThemeToggle } from "@/components/theme-toggle";
import { isSessionConfigured, isUnlocked } from "@/lib/auth";

export const dynamic = "force-dynamic";

export const metadata = { title: "Sign in · Streak" };

export default async function LoginPage() {
  if (await isUnlocked()) redirect("/");

  return (
    <main className="relative flex min-h-dvh flex-col items-center justify-center px-4 py-16">
      <p className="absolute top-4 left-4 flex h-10 items-center gap-2">
        <ChainMarkIcon className="h-5 w-auto" />
        <span className="font-display text-[24px] leading-none font-extrabold">
          Streak
        </span>
      </p>
      <div className="fixed top-4 right-4 z-20">
        <ThemeToggle />
      </div>

      <div className="w-full max-w-sm">
        {/* Two closed links and today's, still open: the chain you come back to. */}
        <Chain
          size="md"
          decorative
          halo="canvas"
          label="Streak"
          className="mx-auto block max-w-[8rem]"
          links={[
            { key: "a", state: "closed", accentClass: "[--accent:var(--ember)]" },
            { key: "b", state: "closed" },
            { key: "c", state: "open" },
          ]}
        />

        <h1 className="type-title-fixed mt-6 text-center">
          Pick up the chain.
        </h1>
        <p className="mt-2 text-center text-[15px] text-ink-soft">
          Sign in to see today&apos;s links.
        </p>

        {!isSessionConfigured() && (
          <p className="notice mt-6">
            Server setup: SESSION_SECRET is not set. Sign-in cannot work until
            the owner adds it.
          </p>
        )}

        <div className="plate mt-6 p-6">
          <SignInForm />
        </div>

        <p className="mt-5 text-center text-[13px] text-ink-soft">
          New here?{" "}
          <Link
            href="/signup"
            className="focus-ring rounded font-semibold text-ink underline underline-offset-4"
          >
            Create an account
          </Link>
        </p>

        <p className="mt-3 flex items-center justify-center gap-1.5 text-center text-[12px] text-ink-soft">
          <LockIcon className="size-3.5 shrink-0" />
          Your password is stored as a hash, never as plain text.
        </p>
      </div>
    </main>
  );
}
