# Streak — a private habit tracker

A single-user habit tracker built around three things worth protecting: staying
smoke-free, staying off porn, and going to the gym. Tick a habit off each day and
the streak keeps growing — miss a day and it resets. Notes, heatmaps and stats
make it easy to see the chain you're building.

- **Responsive** — from a 360px phone to a wide desktop.
- **Light + dark theme** — follows your system by default, remembers your choice.
- **Fast** — Next.js App Router with server actions, no client-side data fetching.
- **Free to host** — Neon free Postgres + Vercel Hobby (or anything that runs Next.js).
- **Optional passcode lock** so a public URL stays yours.

## Stack

| Piece    | Choice                                              |
| -------- | --------------------------------------------------- |
| Framework| Next.js 16 (App Router, React 19, TypeScript)       |
| Styling  | Tailwind CSS v4                                     |
| Database | Postgres + Drizzle ORM (`postgres.js` driver)       |
| Hosting  | Vercel (free) + Neon (free Postgres)                |

## 1. Get a free database (2 minutes)

1. Go to [neon.com](https://neon.com) and sign up (free plan, no card).
2. Create a project — the default database `neondb` is fine.
3. Copy the **connection string** from the dashboard. It looks like:

   ```
   postgresql://neondb_owner:XXXX@ep-cool-name-123456-pooler.ap-southeast-1.aws.neon.tech/neondb?sslmode=require
   ```

4. Paste it into `.env.local` as `DATABASE_URL`, and generate a session secret:

   ```bash
   openssl rand -hex 32   # paste into SESSION_SECRET
   ```

### Prefer to stay offline?

```bash
docker compose up -d   # local Postgres on 127.0.0.1:5432
```

…then set `DATABASE_URL=postgres://postgres:postgres@127.0.0.1:5432/streak`.

## 2. Create the tables

```bash
npm install
npm run db:push     # creates the habits + checkins tables
```

## 3. Run it

```bash
npm run dev         # http://localhost:3000
```

On first load three starter habits appear — **Smoke-free 🚭**, **No-fap 🧘** and
**Gym 🏋️**. Rename, recolour or delete them from a habit's detail page, or add
your own with the **New habit** card.

## 4. Deploy for free

1. Push this folder to a GitHub repo.
2. On [vercel.com](https://vercel.com) → **Add New → Project** → import the repo.
3. Add the environment variables (same values as `.env.local`):
   `DATABASE_URL`, `SESSION_SECRET`, `APP_TIMEZONE`, `APP_PASSCODE`.
4. Deploy. Then open the site once — the first request creates the three starter
   habits.

> **Lock it down:** set `APP_PASSCODE` to something long on the deployed site.
> Without it, anyone with the URL can see and edit your streaks.

## Environment variables

| Variable         | Required | What it does                                                          |
| ---------------- | -------- | --------------------------------------------------------------------- |
| `DATABASE_URL`   | yes      | Postgres connection string (Neon, Supabase, local — anything).        |
| `SESSION_SECRET` | yes      | Signs the unlock cookie. `openssl rand -hex 32`.                      |
| `APP_TIMEZONE`   | no       | IANA timezone used to decide "today". Defaults to `Asia/Kolkata`.      |
| `APP_PASSCODE`   | no       | If set, the app is locked behind this passcode. Leave empty locally.   |

## How it works

**Data model** (`src/lib/db/schema.ts`)

- `habits` — name, emoji, colour, your "why", sort order.
- `checkins` — one row per `(habit, day)`, where `day` is a plain `YYYY-MM-DD`
  string resolved in `APP_TIMEZONE`. Unique index on the pair, so double ticks
  are impossible.

**Streaks** (`src/lib/streaks.ts`)

- `currentStreak` counts back from today; if today isn't ticked yet the streak
  still shows yesterday's run and is flagged "today pending" until midnight.
- `bestStreak` is the longest consecutive run ever.
- Plus 30-day completion rate, last-7-days strip, perfect days (every habit
  ticked) and the longest perfect run.

**Actions** (`src/app/actions.ts`)

- `toggleHabitDay` — check/uncheck any day (used by the cards **and** the
  heatmap, so you can backfill a day you forgot).
- `createHabit` / `updateHabit` / `deleteHabit`, `saveNote`, `unlock` / `lock`.
- The check button and heatmap use `useOptimistic`, so the UI reacts instantly
  and settles once the server confirms.

## Scripts

| Command             | Purpose                                  |
| ------------------- | ---------------------------------------- |
| `npm run dev`       | Dev server                               |
| `npm run build`     | Production build                         |
| `npm run start`     | Serve the production build               |
| `npm run lint`      | ESLint                                   |
| `npm run db:push`   | Sync the Drizzle schema to the database  |
| `npm run db:studio` | Browse your data in Drizzle Studio       |

## Making it yours

- **Add a habit** — "New habit" card on the dashboard. Any emoji + colour.
- **Fix a missed day** — open a habit and tap a square in the heatmap.
- **Reflect** — the note box on a habit page stores one note per day.
- **Turn off the lock** — remove `APP_PASSCODE` from the environment.
- **Different theme colours** — edit the CSS variables in `src/app/globals.css`.
