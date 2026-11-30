import { config as loadEnv } from "dotenv";
import { defineConfig } from "drizzle-kit";

// Mirrors Next's own precedence: .env.local overrides .env.
loadEnv({ path: ".env.local", quiet: true });
loadEnv({ path: ".env", quiet: true });

function databaseUrl(): string {
  if (process.env.DATABASE_URL) return process.env.DATABASE_URL;

  const host = process.env.DB_HOST ?? "127.0.0.1";
  const port = process.env.DB_PORT ?? "3306";
  const user = process.env.DB_USER;
  const password = process.env.DB_PASSWORD ?? "";
  const database = process.env.DB_DATABASE;

  if (!user || !database) {
    throw new Error(
      "Set DATABASE_URL, or DB_USER and DB_DATABASE, in .env.local before running drizzle-kit.",
    );
  }

  return `mysql://${encodeURIComponent(user)}:${encodeURIComponent(password)}@${host}:${port}/${database}`;
}

export default defineConfig({
  dialect: "mysql",
  schema: "./lib/db/schema.ts",
  out: "./drizzle",
  dbCredentials: { url: databaseUrl() },
  // `strict` makes drizzle-kit ask before running anything destructive, and
  // `verbose` prints the SQL it is about to execute. Both are deliberate: the
  // project rule is that no schema change runs unseen.
  strict: true,
  verbose: true,
});
