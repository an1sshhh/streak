# Streak — a private habit tracker

A habit tracker built around three things worth protecting: staying smoke-free,
staying off porn, and going to the gym. Tick a habit off each day and the streak
keeps growing — miss a day and it resets. Notes, heatmaps and stats make it easy
to see the chain you're building.

- **Responsive** — from a 360px phone to a wide desktop.
- **Light + dark theme** — follows your system by default, remembers your choice.
- **Fast** — Next.js App Router with server actions, no client-side data fetching.
- **Free to host** — Neon free Postgres + Vercel Hobby (or anything that runs Next.js).
- **Many accounts, private data** — anyone can sign up, and each account sees
  only its own habits and check-ins.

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

   Keep `DATABASE_URL` in one file only. If `.env.local` also defines it, that
   value wins over `.env`.

### Prefer to stay offline?

```bash
docker compose up -d   # local Postgres on 127.0.0.1:5432
```

…then set `DATABASE_URL=postgres://postgres:postgres@127.0.0.1:5432/streak`.

## 2. Create the tables

```bash
npm install
npm run db:push     # creates the users, habits and checkins tables
```

## 3. Run it

```bash
npm run dev         # http://localhost:3000
```

Open the site. **Create your account**: enter an email and a password (at least
8 characters). Anyone can register, and each account starts with an empty board.
Later visits go to **Sign in**.

The database starts empty. Add your habits with the **New habit** card. Change
your password on the **Settings** page.

## 4. Deploy for free

1. Push this folder to a GitHub repo.
2. On [vercel.com](https://vercel.com) → **Add New → Project** → import the repo.
3. Add the environment variables (same values as `.env.local`):
   `DATABASE_URL`, `SESSION_SECRET`, `APP_TIMEZONE`.
4. Deploy, open the site, and create your account.

## Environment variables

| Variable         | Required | What it does                                                          |
| ---------------- | -------- | --------------------------------------------------------------------- |
| `DATABASE_URL`   | yes      | Postgres connection string (Neon, Supabase, local — anything).        |
| `SESSION_SECRET` | yes      | Signs the sign-in cookie. `openssl rand -hex 32`.                     |
| `APP_TIMEZONE`   | no       | IANA timezone used to decide "today". Defaults to `Asia/Kolkata`.      |

The email and the password hash live in the `users` table, not in the
environment. The password is hashed with scrypt and a random salt.

## How it works

**Data model** (`src/lib/db/schema.ts`)

- `users` — email and the hashed password. One row per account.
- `habits` — name, emoji, colour, your "why", sort order, and `user_id` (the
  owner). Deleting an account deletes its habits.
- `checkins` — one row per `(habit, day)`, where `day` is a plain `YYYY-MM-DD`
  string resolved in `APP_TIMEZONE`. Unique index on the pair, so double ticks
  are impossible.
- `notes` — one note per `(habit, day)`. Notes are stored apart from check-ins,
  so writing a note never ticks the habit off by accident.

**Streaks** (`src/lib/streaks.ts`)

- `currentStreak` counts back from today; if today isn't ticked yet the streak
  still shows yesterday's run and is flagged "today pending" until midnight.
- `bestStreak` is the longest consecutive run ever.
- Plus 30-day completion rate, last-7-days strip, perfect days (every habit
  ticked) and the longest perfect run.

**Actions** (`src/app/actions.ts`)

- `toggleHabitDay` — check/uncheck any day (used by the cards **and** the
  heatmap, so you can backfill a day you forgot).
- `createHabit` / `updateHabit` / `deleteHabit`, `saveNote`, `signIn` / `signUp`
  / `signOut`, `changePassword`.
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
- **Change your password** — the Settings page, or sign out and use the same
  account.
- **Different theme colours** — edit the CSS variables in `src/app/globals.css`.
