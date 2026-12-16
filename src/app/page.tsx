import { ActivityHeatmap } from "@/components/activity-heatmap";
import { AppHeader } from "@/components/app-header";
import { HabitCard } from "@/components/habit-card";
import { NewHabitDialog } from "@/components/new-habit-dialog";
import { StatTile } from "@/components/stat-tile";
import { Chain, type ChainLink } from "@/components/chain";
import { requireUser } from "@/lib/auth";
import { palette } from "@/lib/colors";
import { getBoard } from "@/lib/data";
import { APP_TIMEZONE, formatLongDay } from "@/lib/dates";

export const dynamic = "force-dynamic";

/** The hero chain shows one link per habit, up to this many. */
const HERO_LINKS = 10;

const QUOTES = [
  "You don't have to be perfect. Just don't break the chain twice.",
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

function plural(n: number, one: string, many: string): string {
  return n === 1 ? one : many;
}

export default async function HomePage() {
  const account = await requireUser();

  const board = await getBoard(account.id);
  const { items, summary, today } = board;
  const total = items.length;
  const doneToday = items.filter((item) => item.stats.doneToday).length;
  const remaining = total - doneToday;

  const headline =
    total === 0
      ? "Start your first chain."
      : remaining === 0
        ? "Every link closed today."
        : `${remaining} left to close today.`;

  const subline =
    total === 0
      ? "Pick one habit you want to own. You can add more later."
      : quoteFor(today);

  // Hero link n follows card n instantly via the .board :has() slot rules.
  const heroLinks: ChainLink[] =
    total === 0
      ? [
          { key: "e0", state: "open" },
          { key: "e1", state: "idle" },
          { key: "e2", state: "idle" },
          { key: "e3", state: "idle" },
        ]
      : items.slice(0, HERO_LINKS).map((item, index) => ({
          key: item.habit.id,
          state: item.stats.doneToday ? "closed" : "open",
          heroSlot: index,
          accentClass: palette(item.habit.color).vars,
          title: `${item.habit.name}: ${item.stats.doneToday ? "done" : "open"}`,
        }));

  return (
    <>
      <AppHeader />

      <main className="board mx-auto grid w-full max-w-6xl flex-1 content-start grid-cols-1 gap-y-10 px-4 pt-6 pb-20 sm:gap-y-12 sm:px-6 sm:pt-10 lg:grid-cols-[minmax(0,1fr)_22rem] lg:gap-x-12">
        {/* Hero: on bare canvas, never a plate */}
        <section
          aria-labelledby="hero-title"
          className="min-w-0 lg:col-start-1 lg:row-start-1"
        >
          <p className="text-[13px] leading-[1.45] text-ink-soft">
            {formatLongDay(today)}
          </p>
          <h1 id="hero-title" className="type-title mt-2">
            {greeting()}.
          </h1>
          <p className="mt-2 text-[17px] font-medium">{headline}</p>

          <div className="mt-6 flex items-end gap-5">
            <div className="flex min-w-0 shrink items-end gap-3">
              <Chain
                size="lg"
                halo="canvas"
                animateIn
                complete={total > 0 && remaining === 0}
                className="min-w-0 shrink lg:h-[88px] lg:w-auto"
                label={`${doneToday} of ${total} habits done today`}
                links={heroLinks}
              />
              {total > HERO_LINKS && (
                <span className="type-label shrink-0 pb-1 tabular-nums">
                  +{total - HERO_LINKS}
                </span>
              )}
            </div>
            {total > 0 && (
              <p className="flex shrink-0 items-baseline">
                <span className="type-num-l tabular-nums">{doneToday}</span>
                <span className="text-[17px] font-medium text-ink-soft tabular-nums">
                  /{total}
                </span>
              </p>
            )}
          </div>

          <p className="mt-6 max-w-md border-l-2 border-seam pl-3 text-[13px] leading-[1.45] text-ink-soft">
            {subline}
          </p>
        </section>

        {/* Today: straight after the hero on phones */}
        <section
          aria-labelledby="today-title"
          className="min-w-0 lg:col-span-2 lg:row-start-2"
        >
          <div className="mb-3 flex items-baseline justify-between gap-3">
            <h2 id="today-title" className="type-h2">
              Today
            </h2>
            {total > 0 && (
              <p className="type-label tabular-nums">
                {doneToday} of {total} closed
              </p>
            )}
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
            <NewHabitDialog empty={total === 0} />
          </div>
        </section>

        {/* Ledger: beside the hero on desktop, below Today on phones */}
        {total > 0 && (
          <section
            aria-label="Totals"
            className="min-w-0 lg:col-start-2 lg:row-start-1 lg:self-end"
          >
            <div className="ledger grid grid-cols-2">
              <StatTile
                label="Longest live run"
                value={summary.longestCurrentStreak}
                unit={plural(summary.longestCurrentStreak, "day", "days")}
              />
              <StatTile
                label="Perfect days"
                value={summary.perfectDays}
                hint={`${summary.perfectThisMonth} this month`}
              />
              <StatTile
                label="Best perfect run"
                value={summary.bestPerfectRun}
                unit={plural(summary.bestPerfectRun, "day", "days")}
              />
              <StatTile
                label="Check-ins"
                value={summary.totalCheckins}
                hint="All time"
              />
            </div>
          </section>
        )}

        {/* Consistency: nothing to show before the first habit exists */}
        {total > 0 && (
          <section
            aria-labelledby="weeks-title"
            className="min-w-0 lg:col-span-2 lg:row-start-3"
          >
            <h2 id="weeks-title" className="type-h2 mb-3">
              Last 16 weeks
            </h2>
            <div className="plate grid gap-6 p-5 sm:p-6 lg:grid-cols-[36rem_minmax(0,1fr)] lg:items-end lg:gap-10">
              <ActivityHeatmap
                daysByHabit={items.map((item) => item.days)}
                today={today}
                weeks={16}
              />
              <div className="flex flex-col gap-3 lg:border-l lg:border-seam lg:pl-6">
                <p className="max-w-xs text-[13px] leading-[1.45] text-ink-soft">
                  Darker days had more habits closed. Ember marks a perfect
                  day, and perfect runs weld into one bar.
                </p>
                <div
                  className="type-label flex items-center gap-1.5"
                  aria-hidden
                >
                  <span className="mr-0.5">None</span>
                  <span className="size-3 rounded-[3px] bg-ink/[0.08]" />
                  <span className="size-3 rounded-[3px] bg-ink/[0.22]" />
                  <span className="size-3 rounded-[3px] bg-ink/[0.40]" />
                  <span className="size-3 rounded-[3px] bg-ink/[0.62]" />
                  <span className="size-3 rounded-[3px] bg-ember" />
                  <span className="ml-0.5">All</span>
                </div>
              </div>
            </div>
          </section>
        )}
      </main>
    </>
  );
}
