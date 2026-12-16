import Link from "next/link";
import { notFound } from "next/navigation";

import { AppHeader } from "@/components/app-header";
import { Chain, type ChainLink } from "@/components/chain";
import { CheckButton } from "@/components/check-button";
import { DeleteHabitForm } from "@/components/delete-habit-form";
import { EditHabitForm } from "@/components/edit-habit-form";
import { HabitHeatmap } from "@/components/habit-heatmap";
import { ArrowLeftIcon, ChevronRightIcon } from "@/components/icons";
import { NoteForm } from "@/components/note-form";
import { StatTile } from "@/components/stat-tile";
import { requireUser } from "@/lib/auth";
import { cn } from "@/lib/cn";
import { palette } from "@/lib/colors";
import { getHabitById, getHabitNotes } from "@/lib/data";
import { addDays, eachDay, formatShortDay, todayISO } from "@/lib/dates";

export const dynamic = "force-dynamic";

/** How far the live run is from the best one, in plain words. */
function distanceCopy(current: number, best: number): string {
  if (current === 0) return "Close today's link to start a run.";
  if (current < best) {
    return `${best - current} short of your best run (${best}).`;
  }
  return "Your best run yet.";
}

export default async function HabitPage({ params }: PageProps<"/h/[id]">) {
  const account = await requireUser();

  const { id } = await params;
  const item = await getHabitById(id, account.id);
  if (!item) notFound();

  const notes = await getHabitNotes(id, account.id);
  const { habit, stats } = item;
  const today = todayISO();
  const accent = palette(habit.color);
  const createdDay = todayISO(habit.createdAt);
  const todayNote = notes.find((note) => note.day === today)?.note ?? "";
  const pastNotes = notes.filter((note) => note.day !== today);

  const streak = stats.currentStreak;
  const best = stats.bestStreak;

  // The last 14 days as links: closed when kept, open for today, broken for a
  // miss, idle for days before the habit existed.
  const doneDays = new Set(item.days);
  const fortnight = eachDay(addDays(today, -13), today);
  const chainLinks: ChainLink[] = fortnight.map((day) => {
    const done = doneDays.has(day);
    return {
      key: day,
      state: done
        ? "closed"
        : day === today
          ? "open"
          : day < createdDay
            ? "idle"
            : "broken",
      today: day === today,
      title: `${formatShortDay(day)}${done ? ", done" : ""}`,
    };
  });
  const keptInWindow = fortnight.filter((day) => doneDays.has(day)).length;

  return (
    <>
      <AppHeader />

      <main className="mx-auto w-full max-w-4xl flex-1 px-4 pt-6 pb-20 sm:px-6 sm:pt-8">
        <Link
          href="/"
          className="focus-ring inline-flex h-11 items-center gap-1.5 rounded-[8px] text-[13px] font-semibold text-ink-soft transition-colors hover:text-ink"
        >
          <ArrowLeftIcon className="size-4" />
          Today
        </Link>

        {/* Hero: the habit, its live run and the last 14 links. The clasp
            (CheckButton) closes today's link via .habit-plate:has(). */}
        <section
          aria-labelledby="habit-name"
          className={cn("plate habit-plate mt-2 p-5 sm:p-7", accent.vars)}
        >
          <div className="flex items-start gap-4">
            <div className="grid size-14 shrink-0 place-items-center rounded-[10px] border border-seam bg-canvas text-3xl">
              <span aria-hidden>{habit.emoji}</span>
            </div>

            <div className="min-w-0 flex-1 pt-1">
              <h1
                id="habit-name"
                className="font-display text-[32px] leading-none font-bold text-balance break-words sm:text-[40px]"
              >
                {habit.name}
              </h1>
              <p className="mt-2 text-[15px] text-ink-soft">
                {habit.intention || `Tracked since ${formatShortDay(createdDay)}`}
              </p>
            </div>

            <CheckButton
              habitId={habit.id}
              habitName={habit.name}
              day={today}
              done={stats.doneToday}
              color={habit.color}
            />
          </div>

          <div className="mt-8">
            <p className="flex items-baseline gap-2">
              <span
                className={cn(
                  "type-num-xl",
                  streak === 0 ? "text-ink-soft" : "text-ink",
                )}
              >
                {streak}
              </span>
              <span
                className={cn(
                  "text-[17px] font-medium",
                  streak === 0 ? "text-ink-soft" : accent.text,
                )}
              >
                {streak === 1 ? "day unbroken" : "days unbroken"}
              </span>
            </p>

            <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-[13px] leading-[1.45]">
              <p className="text-ink-soft">{distanceCopy(streak, best)}</p>
              {stats.atRisk && (
                <p className="fuse-row inline-flex items-center gap-1.5 font-medium text-ember">
                  <span className="fuse" aria-hidden />
                  Fuse lit. Close today.
                </p>
              )}
            </div>
          </div>

          <div className="mt-6 w-full">
            <Chain
              size="md"
              className="w-full"
              label={`Last 14 days: ${keptInWindow} of 14 done`}
              links={chainLinks}
            />
            <div
              aria-hidden
              className="type-label mt-1 flex justify-between gap-3"
            >
              <span>{formatShortDay(fortnight[0])}</span>
              <span>Today</span>
            </div>
          </div>
        </section>

        <div className="ledger mt-4 grid grid-cols-2 sm:grid-cols-4">
          <StatTile
            label="Best run"
            value={best}
            unit={best === 1 ? "day" : "days"}
          />
          <StatTile label="Last 30 days" value={stats.rate30} unit="%" />
          <StatTile
            label="Check-ins"
            value={stats.totalDone}
            hint={`since ${formatShortDay(createdDay)}`}
          />
          <StatTile label="Days tracked" value={stats.tracked} />
        </div>

        <section aria-labelledby="chain-heading" className="mt-10 sm:mt-12">
          <h2 id="chain-heading" className="type-h2 mb-3">
            The chain
          </h2>
          <div className="plate grid gap-6 p-5 sm:p-6 lg:grid-cols-[28rem_minmax(0,1fr)] lg:items-end lg:gap-10">
            {/* Fewer, larger days on phones so a tap lands on the right one. */}
            <div className="sm:hidden">
              <HabitHeatmap
                habitId={habit.id}
                days={item.days}
                today={today}
                color={habit.color}
                since={createdDay}
                weeks={8}
              />
            </div>
            <div className="hidden sm:block">
              <HabitHeatmap
                habitId={habit.id}
                days={item.days}
                today={today}
                color={habit.color}
                since={createdDay}
              />
            </div>
            <p className="hidden max-w-xs border-l border-seam pl-6 text-[13px] leading-[1.45] text-ink-soft lg:block">
              Each column is a week, Monday at the top. Kept days next to each
              other weld into one bar.
            </p>
          </div>
        </section>

        <section aria-labelledby="logbook-heading" className="mt-10 sm:mt-12">
          <div className="mb-3 flex items-baseline justify-between gap-3">
            <h2 id="logbook-heading" className="type-h2">
              Logbook
            </h2>
            <p className="type-label">Today&apos;s note</p>
          </div>
          <div className="plate p-5 sm:p-6">
            <NoteForm habitId={habit.id} day={today} note={todayNote} />

            {pastNotes.length > 0 && (
              <div className="mt-6 border-t border-seam pt-4">
                <h3 className="type-label">Earlier</h3>
                <ul className="mt-2 divide-y divide-seam">
                  {pastNotes.map((note) => (
                    <li
                      key={note.day}
                      className="grid grid-cols-[4.5rem_minmax(0,1fr)] gap-3 py-3 sm:grid-cols-[6rem_minmax(0,1fr)]"
                    >
                      <time
                        dateTime={note.day}
                        className="font-display text-[15px] leading-[1.55] font-bold text-ink-soft tabular-nums"
                      >
                        {formatShortDay(note.day)}
                      </time>
                      <p className="text-[15px] leading-[1.55] break-words whitespace-pre-line">
                        {note.note}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </section>

        <details className="detail-disclosure plate group mt-10 sm:mt-12">
          <summary className="focus-ring flex cursor-pointer list-none items-center justify-between gap-3 rounded-[10px] p-5 sm:p-6">
            <h2 className="type-h2">Edit habit</h2>
            <ChevronRightIcon className="size-5 text-ink-soft transition-transform duration-200 group-open:rotate-90" />
          </summary>
          <div className="border-t border-seam p-5 sm:p-6">
            <EditHabitForm
              habit={{
                id: habit.id,
                name: habit.name,
                emoji: habit.emoji,
                color: habit.color,
                intention: habit.intention,
              }}
            />
          </div>
        </details>

        <section
          aria-labelledby="delete-heading"
          className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-seam pt-6 sm:mt-12"
        >
          <div className="min-w-0">
            <h2 id="delete-heading" className="type-name">
              Delete this habit
            </h2>
            <p className="mt-1 text-[13px] leading-[1.45] text-ink-soft">
              Removes it and its {stats.totalDone} check-in
              {stats.totalDone === 1 ? "" : "s"} for good.
            </p>
          </div>
          <DeleteHabitForm habitId={habit.id} habitName={habit.name} />
        </section>
      </main>
    </>
  );
}
