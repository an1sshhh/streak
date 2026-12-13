import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center px-6 text-center">
      <p className="text-[11px] font-semibold tracking-[0.2em] text-ink-soft uppercase">
        404
      </p>
      <h1 className="mt-2 text-2xl font-semibold tracking-tight">
        That streak doesn&apos;t exist
      </h1>
      <p className="mt-1 text-sm text-ink-soft">
        The habit may have been deleted — or the link is off.
      </p>
      <Link
        href="/"
        className="focus-ring mt-6 rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-canvas transition hover:opacity-90"
      >
        Back to today
      </Link>
    </main>
  );
}
