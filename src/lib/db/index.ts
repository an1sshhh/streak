import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";

import * as schema from "./schema";

type Db = ReturnType<typeof createClient>["db"];

function createClient() {
  const url = process.env.DATABASE_URL;
  if (!url) {
    throw new Error(
      "DATABASE_URL is not set. Copy .env.example to .env.local and paste your Postgres connection string.",
    );
  }

  const client = postgres(url, {
    // Works with Neon / Supabase poolers; harmless elsewhere.
    prepare: false,
    // Serverless handlers should keep a single connection per instance.
    max: 1,
    idle_timeout: 20,
    connect_timeout: 15,
  });

  return { client, db: drizzle(client, { schema }) };
}

const globalForDb = globalThis as unknown as {
  __streakDb?: ReturnType<typeof createClient>;
};

function getClient() {
  if (!globalForDb.__streakDb) {
    globalForDb.__streakDb = createClient();
  }
  return globalForDb.__streakDb;
}

export function getDb(): Db {
  return getClient().db;
}

export { schema };
