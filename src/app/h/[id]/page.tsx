import Link from "next/link";
import { notFound } from "next/navigation";

import { AppHeader } from "@/components/app-header";
import { CheckButton } from "@/components/check-button";
import { DeleteHabitForm } from "@/components/delete-habit-form";
import { EditHabitForm } from "@/components/edit-habit-form";
import { HabitHeatmap } from "@/components/habit-heatmap";
import { NoteForm } from "@/components/note-form";
import { StatTile } from "@/components/stat-tile";
import {
  ArrowLeftIcon,
  CalendarIcon,
  ChartIcon,
  FlameIcon,
  TrophyIcon,
} from "@/components/icons";
import { requireUser } from "@/lib/auth";
import { cn } from "@/lib/cn";
import { palette } from "@/lib/colors";
import { getHabitById, getHabitNotes } from "@/lib/data";
import { formatLongDay, formatShortDay, todayISO } from "@/lib/dates";

export const dynamic = "force-dynamic";

export default async function HabitPage({ params }: PageProps<"/h/[id]">) {
  const account = await requireUser();

  const { id } = await params;
  const item = await getHabitById(id, account.id);
  if (!item) notFound();

  const notes = await getHabitNotes(id, account.id);
  const { habit, stats } = item;
  const today = todayISO();
  const accent = palette(habit.color);
  const todayNote = notes.find((note) => note.day === today)?.note ?? "";
  const pastNotes = notes.filter((note) => note.day !== today);

  return (
    <>
      <AppHeader />

      <main className="mx-auto w-full max-w-4xl flex-1 px-4 pt-6 pb-16 sm:px-6 sm:pt-8">
        <Link
          href="/"
          className="focus-ring inline-flex items-center gap-1.5 rounded-lg text-xs font-semibold text-ink-soft transition hover:text-ink"
        >
          <ArrowLeftIcon className="size-4" />
          Back to today
        </Link>

        {/* Header card */}
        <section className="surface animate-rise relative mt-4 overflow-hidden p-6">
          <span
            aria-hidden
            className={cn(
              "pointer-events-none absolute -top-20 -right-16 size-52 rounded-full bg-linear-to-br opacity-20 blur-3xl",
              accent.gradient,
            )}
          />

          <div className="relative flex items-start gap-4">
            <div
              className={cn(
                "grid size-14 shrink-0 place-items-center rounded-2xl border text-3xl",
                accent.tint,
              )}
            >
              <span aria-hidden>{habit.emoji}</span>
            </div>

            <div className="min-w-0 flex-1">
              <h1 className="text-xl font-semibold tracking-tight text-balance sm:text-2xl">
                {habit.name}
              </h1>
              {habit.intention ? (
                <p className="mt-1.5 text-[13px] leading-relaxed text-ink-soft">
                  {habit.intention}
                </p>
              ) : (
                <p className="mt-1.5 text-[13px] text-ink-soft/70">
                  Tracked since {formatShortDay(todayISO(habit.createdAt))}
                </p>
              )}
            </div>

            <CheckButton
              habitId={habit.id}
              habitName={habit.name}
              day={today}
              done={stats.doneToday}
              color={habit.color}
            />
          </div>

          <div className="relative mt-5 flex items-center justify-between gap-3 border-t border-line pt-4">
            <div className="flex items-center gap-2 text-xs text-ink-soft">
              <CalendarIcon className="size-4" />
              {formatLongDay(today)}
            </div>
            <span
              className={cn(
                "rounded-full border px-3 py-1 text-[11px] font-semibold",
                stats.doneToday
                  ? cn(accent.tint, accent.text)
                  : "border-line text-ink-soft",
              )}
            >
              {stats.doneToday
                ? "checked in today"
                : stats.atRisk
                  ? "today still open"
                  : "not checked in yet"}
            </span>
          </div>
        </section>

        {/* Stats */}
        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
          <StatTile
            label="Current streak"
            value={`${stats.currentStreak}d`}
            hint={stats.atRisk ? "check in to keep it" : "keep going"}
            icon={
              <FlameIcon
                className={cn(
                  "size-3.5",
                  stats.currentStreak > 0 && "animate-flame",
                )}
              />
            }
            delay={0}
          />
          <StatTile
            label="Best streak"
            value={`${stats.bestStreak}d`}
            hint="personal record"
            icon={<TrophyIcon className="size-3.5" />}
            delay={70}
          />
          <StatTile
            label="Last 30 days"
            value={`${stats.rate30}%`}
            hint="completion rate"
            icon={<ChartIcon className="size-3.5" />}
            delay={140}
          />
          <StatTile
            label="Total check-ins"
            value={stats.totalDone}
            hint={`since ${formatShortDay(todayISO(habit.createdAt))}`}
            icon={<CalendarIcon className="size-3.5" />}
            delay={210}
          />
        </div>

        {/* Heatmap */}
        <section className="surface mt-4 p-5 sm:p-6">
          <h2 className="text-base font-semibold tracking-tight">
            The chain
          </h2>
          <p className="mt-0.5 mb-4 text-xs text-ink-soft">
            Every filled square is a day you showed up.
          </p>
          <HabitHeatmap
            habitId={habit.id}
            days={item.days}
            today={today}
            color={habit.color}
          />
        </section>

        {/* Notes */}
        <section className="surface mt-4 p-5 sm:p-6">
          <h2 className="text-base font-semibold tracking-tight">
            Today&apos;s note
          </h2>
          <p className="mt-0.5 mb-3 text-xs text-ink-soft">
            Capture triggers, wins or anything worth remembering.
          </p>
          <NoteForm habitId={habit.id} day={today} note={todayNote} />

          {pastNotes.length > 0 && (
            <div className="mt-5 border-t border-line pt-4">
              <h3 className="text-[11px] font-semibold tracking-[0.14em] text-ink-soft uppercase">
                Earlier notes
              </h3>
              <ul className="mt-2 flex flex-col gap-2">
                {pastNotes.map((note) => (
                  <li
                    key={note.day}
                    className="rounded-2xl bg-ink/[0.03] px-3.5 py-2.5 text-[13px] leading-relaxed dark:bg-white/[0.04]"
                  >
                    <span className="mr-2 text-[11px] font-semibold text-ink-soft">
                      {formatShortDay(note.day)}
                    </span>
                    {note.note}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </section>

        {/* Edit */}
        <section className="surface mt-4 p-5 sm:p-6">
          <h2 className="text-base font-semibold tracking-tight">
            Edit habit
          </h2>
          <p className="mt-0.5 mb-4 text-xs text-ink-soft">
            Rename it, change the colour, or rewrite your why.
          </p>
          <EditHabitForm
            habit={{
              id: habit.id,
              name: habit.name,
              emoji: habit.emoji,
              color: habit.color,
              intention: habit.intention,
            }}
          />
        </section>

        {/* Danger zone */}
        <section className="surface mt-4 flex flex-wrap items-center justify-between gap-3 p-5 sm:p-6">
          <div>
            <h2 className="text-sm font-semibold">Delete this habit</h2>
            <p className="mt-0.5 text-xs text-ink-soft">
              Removes the habit and its {stats.totalDone} check-in
              {stats.totalDone === 1 ? "" : "s"} for good.
            </p>
          </div>
          <DeleteHabitForm habitId={habit.id} habitName={habit.name} />
        </section>
      </main>
    </>
  );
}
