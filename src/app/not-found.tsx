import Link from "next/link";

import { Chain } from "@/components/chain";

export default function NotFound() {
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center px-6 py-16 text-center">
      <Chain
        size="md"
        decorative
        halo="canvas"
        label="A broken chain"
        className="mx-auto block max-w-[8rem]"
        links={[
          { key: "a", state: "closed", accentClass: "[--accent:var(--ink-soft)]" },
          { key: "b", state: "broken" },
          { key: "c", state: "closed", accentClass: "[--accent:var(--ink-soft)]" },
        ]}
      />

      <h1 className="type-title-fixed mt-6">That chain doesn&apos;t exist.</h1>
      <p className="mt-2 max-w-sm text-[15px] text-ink-soft">
        The habit may have been deleted, or the link is wrong.
      </p>

      <Link href="/" className="btn btn-primary mt-8">
        Back to today
      </Link>
    </main>
  );
}
