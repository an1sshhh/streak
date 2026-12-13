import { ActivityHeatmap } from "@/components/activity-heatmap";
import { AppHeader } from "@/components/app-header";
import { HabitCard } from "@/components/habit-card";
import { NewHabitDialog } from "@/components/new-habit-dialog";
import { ProgressRing } from "@/components/progress-ring";
import { StatTile } from "@/components/stat-tile";
import {
  CalendarIcon,
  ChartIcon,
  FlameIcon,
  SparkleIcon,
  TrophyIcon,
} from "@/components/icons";
import { requireUnlocked } from "@/lib/auth";
import { getBoard } from "@/lib/data";
import { APP_TIMEZONE, formatLongDay } from "@/lib/dates";

export const dynamic = "force-dynamic";

const QUOTES = [
  "You don't have to be perfect — just don't break the chain twice.",
  "The urge passes whether you feed it or not. Give it ten minutes.",
  "Discipline is choosing what you want most over what you want now.",
  "Every tick is a vote for the person you're becoming.",
  "Small days, stacked, become a different life.",
  "You've already done the hard part: starting.",
  "Missing one day is an accident. Missing two is a decision.",
];

function quoteFor(day: string): string {
  let hash = 0;
  for (const char of day) hash = (hash * 31 + char.charCodeAt(0)) % 99_991;
  return QUOTES[hash % QUOTES.length];
}

function greeting(): string {
  const hour = Number(
    new Intl.DateTimeFormat("en-GB", {
      timeZone: APP_TIMEZONE,
      hour: "2-digit",
      hourCycle: "h23",
    }).format(new Date()),
  );

  if (hour < 5) return "Still up";
  if (hour < 12) return "Good morning";
  if (hour < 17) return "Good afternoon";
  if (hour < 22) return "Good evening";
  return "Late night";
}

export default async function HomePage() {
  await requireUnlocked();

  const board = await getBoard();
  const { items, summary, today } = board;
  const total = items.length;
  const doneToday = items.filter((item) => item.stats.doneToday).length;
  const remaining = total - doneToday;

  const headline =
    total === 0
      ? "Let's set up your first streak."
      : remaining === 0
        ? "Every chain is alive today."
        : `${remaining} left to keep the chain alive.`;

  const subline =
    total === 0
      ? "Start with one habit you want to own — you can add more later."
      : quoteFor(today);

  return (
    <>
      <AppHeader />

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 pt-6 pb-16 sm:px-6 sm:pt-10">
        {/* Hero */}
        <section className="surface animate-rise relative overflow-hidden p-6 sm:p-8">
          <span
            aria-hidden
            className="animate-float pointer-events-none absolute -top-24 -left-16 size-64 rounded-full bg-indigo-500/20 blur-3xl"
          />
          <span
            aria-hidden
            className="animate-float pointer-events-none absolute -right-20 -bottom-24 size-64 rounded-full bg-emerald-500/15 blur-3xl"
            style={{ animationDelay: "-5s" }}
          />

          <div className="relative flex flex-col-reverse items-center gap-6 sm:flex-row sm:items-center sm:justify-between sm:gap-8">
            <div className="w-full flex-1 text-center sm:text-left">
              <p className="text-[11px] font-semibold tracking-[0.16em] text-ink-soft uppercase">
                {formatLongDay(today)}
              </p>
              <h1 className="mt-2 text-2xl font-semibold tracking-tight text-balance sm:text-3xl">
                {greeting()}
              </h1>
              <p className="mt-1 text-sm font-medium text-ink-soft sm:text-base">
                {headline}
              </p>
              <p className="mt-3 max-w-md text-[13px] leading-relaxed text-ink-soft/85 sm:mx-0">
                {subline}
              </p>

              <div className="mt-5 flex flex-wrap justify-center gap-2 sm:justify-start">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-card-strong/70 px-3 py-1.5 text-[11px] font-semibold">
                  <FlameIcon className="size-3.5 text-orange-500" />
                  {summary.longestCurrentStreak} day best run
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-card-strong/70 px-3 py-1.5 text-[11px] font-semibold">
                  <SparkleIcon className="size-3.5 text-indigo-500" />
                  {summary.perfectThisMonth} perfect days this month
                </span>
              </div>
            </div>

            <ProgressRing done={doneToday} total={total} />
          </div>
        </section>

        {/* Summary tiles */}
        <div className="mt-4 grid grid-cols-2 gap-3 sm:mt-5 sm:grid-cols-4">
          <StatTile
            label="Longest live streak"
            value={`${summary.longestCurrentStreak}d`}
            hint="currently breathing"
            icon={<FlameIcon className="size-3.5" />}
            delay={0}
          />
          <StatTile
            label="Perfect days"
            value={summary.perfectDays}
            hint="all habits ticked"
            icon={<SparkleIcon className="size-3.5" />}
            delay={70}
          />
          <StatTile
            label="Best perfect run"
            value={`${summary.bestPerfectRun}d`}
            hint="consecutive clean days"
            icon={<TrophyIcon className="size-3.5" />}
            delay={140}
          />
          <StatTile
            label="Check-ins"
            value={summary.totalCheckins}
            hint="lifetime ticks"
            icon={<CalendarIcon className="size-3.5" />}
            delay={210}
          />
        </div>

        {/* Today's habits */}
        <section className="mt-8 sm:mt-10">
          <div className="mb-3 flex items-end justify-between gap-3 px-1">
            <div>
              <h2 className="text-lg font-semibold tracking-tight sm:text-xl">
                Today
              </h2>
              <p className="mt-0.5 text-xs text-ink-soft">
                {total === 0
                  ? "No habits yet"
                  : `${doneToday} of ${total} checked in`}
              </p>
            </div>
            <span className="rounded-full border border-line bg-card px-3 py-1 text-[11px] font-medium text-ink-soft">
              tap the circle to check in
            </span>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 sm:gap-4 xl:grid-cols-3">
            {items.map((item, index) => (
              <HabitCard
                key={item.habit.id}
                item={item}
                today={today}
                index={index}
              />
            ))}
            <NewHabitDialog />
          </div>
        </section>

        {/* Consistency */}
        <section className="surface mt-8 p-5 sm:mt-10 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="flex items-center gap-2 text-base font-semibold tracking-tight">
                <ChartIcon className="size-4 text-indigo-500" />
                Last 12 weeks
              </h2>
              <p className="mt-0.5 text-xs text-ink-soft">
                Each square is a day — darker means more habits ticked.
              </p>
            </div>
            <div className="flex items-center gap-1 text-[10px] text-ink-soft/70">
              less
              <span className="size-2.5 rounded-[2px] bg-ink/[0.06] dark:bg-white/[0.06]" />
              <span className="size-2.5 rounded-[2px] bg-indigo-500/25" />
              <span className="size-2.5 rounded-[2px] bg-indigo-500/50" />
              <span className="size-2.5 rounded-[2px] bg-indigo-500/90" />
              more
            </div>
          </div>

          <div className="mt-4">
            <ActivityHeatmap
              daysByHabit={items.map((item) => item.days)}
              today={today}
            />
          </div>
        </section>

        <footer className="mt-10 text-center text-[11px] text-ink-soft/60">
          Private by default · your data lives in your own Postgres database
        </footer>
      </main>
    </>
  );
}
