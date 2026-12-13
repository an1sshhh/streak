import "dotenv/config";
import { config } from "dotenv";
import { defineConfig } from "drizzle-kit";

// `npm run db:push` should pick up .env.local first, then .env.
config({ path: [".env.local", ".env"], quiet: true });

const url =
  process.env.DATABASE_URL?.trim() ||
  "postgres://postgres:postgres@127.0.0.1:5432/streak";

export default defineConfig({
  schema: "./src/lib/db/schema.ts",
  out: "./drizzle",
  dialect: "postgresql",
  dbCredentials: { url },
  verbose: true,
  strict: false,
});
