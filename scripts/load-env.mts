import { config as loadEnv } from "dotenv";

/**
 * Loads `.env.local` then `.env` as a side effect of being imported.
 *
 * This lives in its own module because imports are evaluated before any
 * statement in the importing file: calling `dotenv.config()` inline would run
 * *after* `lib/db` had already been evaluated and thrown on the missing
 * credentials. Importing this first guarantees the variables exist by the time
 * anything else is loaded.
 *
 * Mirrors Next's own precedence: `.env.local` wins over `.env`.
 */
loadEnv({ path: ".env.local", quiet: true });
loadEnv({ path: ".env", quiet: true });
