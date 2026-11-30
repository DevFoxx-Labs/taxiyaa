/**
 * Server-side environment configuration.
 *
 * Fails closed: a missing or malformed required secret throws at first access
 * instead of silently falling back to a default.
 *
 * Deliberately no `server-only` guard, because the bootstrap CLI in `scripts/`
 * runs this outside Next. Nothing here can leak into a browser bundle anyway:
 * every name read is a bare `process.env.X` with no `NEXT_PUBLIC_` prefix, and
 * Next replaces those with `undefined` on the client — so a stray client import
 * throws "missing environment variable" rather than shipping a secret.
 */

function required(name: string): string {
  const value = process.env[name];
  if (!value || value.trim() === "") {
    throw new Error(
      `Missing required environment variable ${name}. Copy .env.example to .env.local and fill it in.`,
    );
  }
  return value.trim();
}

function optional(name: string, fallback: string): string {
  const value = process.env[name];
  return value && value.trim() !== "" ? value.trim() : fallback;
}

function int(name: string, fallback: number): number {
  const raw = process.env[name];
  if (!raw) return fallback;
  const parsed = Number.parseInt(raw, 10);
  if (!Number.isFinite(parsed) || parsed <= 0) {
    throw new Error(`Environment variable ${name} must be a positive integer.`);
  }
  return parsed;
}

/**
 * Parses either a `mysql://user:pass@host:port/db` URL (what a managed provider
 * hands you in production) or the discrete DB_* variables used locally.
 */
function readDatabaseConfig() {
  const url = process.env.DATABASE_URL?.trim();

  if (url) {
    let parsed: URL;
    try {
      parsed = new URL(url);
    } catch {
      throw new Error("DATABASE_URL is not a valid URL.");
    }
    if (parsed.protocol !== "mysql:" && parsed.protocol !== "mariadb:") {
      throw new Error("DATABASE_URL must use the mysql:// scheme.");
    }
    return {
      host: parsed.hostname,
      port: parsed.port ? Number.parseInt(parsed.port, 10) : 3306,
      user: decodeURIComponent(parsed.username),
      password: decodeURIComponent(parsed.password),
      database: parsed.pathname.replace(/^\//, ""),
      ssl: parsed.searchParams.get("ssl") === "true" || parsed.searchParams.get("sslaccept") === "strict",
    };
  }

  return {
    host: optional("DB_HOST", "127.0.0.1"),
    port: int("DB_PORT", 3306),
    user: required("DB_USER"),
    password: process.env.DB_PASSWORD ?? "",
    database: required("DB_DATABASE"),
    ssl: process.env.DB_SSL === "true",
  };
}

const isProduction = process.env.NODE_ENV === "production";

export const env = {
  isProduction,

  get database() {
    return readDatabaseConfig();
  },

  /**
   * Pepper mixed into every password hash and used to key the HMACs that
   * protect session tokens and hashed IPs. Rotating it invalidates all
   * passwords and sessions, so it is treated as a long-lived secret.
   */
  get authSecret(): string {
    const secret = required("AUTH_SECRET");
    if (secret.length < 32) {
      throw new Error("AUTH_SECRET must be at least 32 characters (use `openssl rand -base64 48`).");
    }
    return secret;
  },

  /**
   * Absolute origin the admin panel is served from. Used for the strict
   * same-origin check on every mutating request (CSRF defence layer 2).
   */
  get appOrigin(): string {
    const origin = isProduction
      ? required("APP_ORIGIN")
      : optional("APP_ORIGIN", "http://localhost:3000");
    return origin.replace(/\/$/, "");
  },

  /** Where uploaded branding files live. Outside `public/` on purpose. */
  get uploadDir(): string {
    return optional("UPLOAD_DIR", "storage/uploads");
  },
} as const;
