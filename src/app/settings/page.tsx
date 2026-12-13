import Link from "next/link";
import { redirect } from "next/navigation";

import { AppHeader } from "@/components/app-header";
import { ChangePasswordForm } from "@/components/change-password-form";
import { ArrowLeftIcon } from "@/components/icons";
import { getAccount, requireUnlocked } from "@/lib/auth";

export const dynamic = "force-dynamic";

export const metadata = { title: "Settings · Streak" };

export default async function SettingsPage() {
  await requireUnlocked();

  const account = await getAccount();
  if (!account) redirect("/login");

  return (
    <>
      <AppHeader />

      <main className="mx-auto w-full max-w-2xl flex-1 px-4 pt-6 pb-16 sm:px-6 sm:pt-8">
        <Link
          href="/"
          className="focus-ring inline-flex items-center gap-1.5 rounded-lg text-xs font-semibold text-ink-soft transition hover:text-ink"
        >
          <ArrowLeftIcon className="size-4" />
          Back to today
        </Link>

        <section className="surface animate-rise mt-4 p-5 sm:p-6">
          <h1 className="text-lg font-semibold tracking-tight">Account</h1>
          <p className="mt-0.5 text-xs text-ink-soft">
            Signed in as{" "}
            <span className="font-semibold text-ink">{account.email}</span>
          </p>
        </section>

        <section className="surface animate-rise mt-4 p-5 sm:p-6 [animation-delay:80ms]">
          <h2 className="text-base font-semibold tracking-tight">
            Change password
          </h2>
          <p className="mt-0.5 mb-4 text-xs text-ink-soft">
            The new password is saved as a hash in your database.
          </p>
          <ChangePasswordForm />
        </section>
      </main>
    </>
  );
}
