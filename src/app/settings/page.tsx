import Link from "next/link";

import { AppHeader } from "@/components/app-header";
import { ChangePasswordForm } from "@/components/change-password-form";
import { ArrowLeftIcon } from "@/components/icons";
import { requireUser } from "@/lib/auth";

export const dynamic = "force-dynamic";

export const metadata = { title: "Settings · Streak" };

export default async function SettingsPage() {
  const account = await requireUser();

  return (
    <>
      <AppHeader />

      <main className="mx-auto w-full max-w-2xl flex-1 px-4 pt-6 pb-20 sm:px-6 sm:pt-8">
        <Link
          href="/"
          className="focus-ring inline-flex h-11 items-center gap-1.5 rounded-[8px] text-[13px] font-semibold text-ink-soft transition-colors hover:text-ink"
        >
          <ArrowLeftIcon className="size-4" />
          Today
        </Link>

        <h1 className="mt-2 font-display text-[36px] leading-none font-bold">
          Settings
        </h1>
        <p className="mt-3 text-[15px] break-words text-ink-soft">
          Signed in as{" "}
          <span className="font-semibold text-ink">{account.email}</span>
        </p>

        <section
          aria-labelledby="change-password-heading"
          className="plate mt-8 p-5 sm:p-6"
        >
          <h2 id="change-password-heading" className="type-h2">
            Change password
          </h2>
          <p className="mt-1.5 mb-5 text-[13px] leading-[1.45] text-ink-soft">
            Stored as a hash, never as plain text.
          </p>
          <ChangePasswordForm />
        </section>
      </main>
    </>
  );
}
