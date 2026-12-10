import {
  bigint,
  boolean,
  datetime,
  index,
  int,
  json,
  mysqlEnum,
  mysqlTable,
  uniqueIndex,
  varchar,
} from "drizzle-orm/mysql-core";
import { sql } from "drizzle-orm";

/**
 * Taxiyaa admin schema.
 *
 * Conventions (see the project database rules):
 * - every timestamp is stored in UTC as `datetime`, written by the app, never
 *   by the client;
 * - business rules that must never be violated are expressed as constraints
 *   (UNIQUE on email, UNIQUE on session token hash, FKs with a deliberate
 *   ON DELETE) rather than relying on application code alone;
 * - nothing here stores a raw secret: passwords are scrypt hashes, session
 *   tokens are stored as HMAC-SHA-256 digests, IP addresses as salted hashes.
 */

const timestamps = {
  createdAt: datetime("created_at", { mode: "date" })
    .notNull()
    .default(sql`CURRENT_TIMESTAMP`),
  updatedAt: datetime("updated_at", { mode: "date" })
    .notNull()
    .default(sql`CURRENT_TIMESTAMP`)
    .$onUpdate(() => new Date()),
};

export const adminUsers = mysqlTable(
  "admin_users",
  {
    id: bigint("id", { mode: "number", unsigned: true }).autoincrement().primaryKey(),
    name: varchar("name", { length: 120 }).notNull(),
    /** Stored lower-cased; the UNIQUE index is what actually prevents duplicates. */
    email: varchar("email", { length: 190 }).notNull(),
    passwordHash: varchar("password_hash", { length: 255 }).notNull(),
    role: mysqlEnum("role", ["super_admin", "admin"]).notNull().default("admin"),
    isActive: boolean("is_active").notNull().default(true),
    /** Set for bootstrap accounts so the first sign-in forces a new password. */
    mustChangePassword: boolean("must_change_password").notNull().default(false),
    passwordChangedAt: datetime("password_changed_at", { mode: "date" }),
    lastLoginAt: datetime("last_login_at", { mode: "date" }),
    /** Consecutive failures since the last success — drives the lockout. */
    failedLoginCount: int("failed_login_count").notNull().default(0),
    lockedUntil: datetime("locked_until", { mode: "date" }),
    /**
     * TOTP shared secret, AES-256-GCM encrypted (`lib/auth/secret-box.ts`).
     * NULL until the admin finishes enrolment; a session is never issued for
     * an account without it (ADMIN-01).
     */
    totpSecretEncrypted: varchar("totp_secret_encrypted", { length: 255 }),
    totpEnabledAt: datetime("totp_enabled_at", { mode: "date" }),
    /** Last accepted 30-second step — a code is never accepted twice. */
    totpLastStep: bigint("totp_last_step", { mode: "number", unsigned: true }),
    ...timestamps,
  },
  (table) => [uniqueIndex("admin_users_email_unique").on(table.email)],
);

/**
 * One-time recovery codes for a lost authenticator. Only an HMAC of each code
 * is stored; `used_at` is set by a conditional UPDATE so a code can be spent
 * exactly once even under concurrent requests.
 */
export const adminRecoveryCodes = mysqlTable(
  "admin_recovery_codes",
  {
    id: bigint("id", { mode: "number", unsigned: true }).autoincrement().primaryKey(),
    adminUserId: bigint("admin_user_id", { mode: "number", unsigned: true })
      .notNull()
      .references(() => adminUsers.id, { onDelete: "cascade" }),
    codeHash: varchar("code_hash", { length: 64 }).notNull(),
    usedAt: datetime("used_at", { mode: "date" }),
    createdAt: datetime("created_at", { mode: "date" })
      .notNull()
      .default(sql`CURRENT_TIMESTAMP`),
  },
  (table) => [
    uniqueIndex("admin_recovery_codes_hash_unique").on(table.codeHash),
    index("admin_recovery_codes_user_idx").on(table.adminUserId),
  ],
);

/**
 * The step between "password accepted" and "session issued". The browser holds
 * `<id>.<secret>` in a short-lived cookie; only an HMAC of the secret is
 * stored. A challenge is single-use and allows a fixed number of code attempts.
 */
export const adminMfaChallenges = mysqlTable(
  "admin_mfa_challenges",
  {
    id: varchar("id", { length: 36 }).primaryKey(),
    tokenHash: varchar("token_hash", { length: 64 }).notNull(),
    adminUserId: bigint("admin_user_id", { mode: "number", unsigned: true })
      .notNull()
      .references(() => adminUsers.id, { onDelete: "cascade" }),
    purpose: mysqlEnum("purpose", ["verify", "enroll"]).notNull(),
    /** Enrolment only: the candidate secret, encrypted, until it is confirmed. */
    pendingSecretEncrypted: varchar("pending_secret_encrypted", { length: 255 }),
    attempts: int("attempts").notNull().default(0),
    expiresAt: datetime("expires_at", { mode: "date" }).notNull(),
    consumedAt: datetime("consumed_at", { mode: "date" }),
    createdAt: datetime("created_at", { mode: "date" })
      .notNull()
      .default(sql`CURRENT_TIMESTAMP`),
  },
  (table) => [
    uniqueIndex("admin_mfa_challenges_token_hash_unique").on(table.tokenHash),
    index("admin_mfa_challenges_user_idx").on(table.adminUserId),
    index("admin_mfa_challenges_expires_idx").on(table.expiresAt),
  ],
);

export const adminSessions = mysqlTable(
  "admin_sessions",
  {
    /** Opaque public id; the secret half of the cookie lives only as a hash. */
    id: varchar("id", { length: 36 }).primaryKey(),
    tokenHash: varchar("token_hash", { length: 64 }).notNull(),
    adminUserId: bigint("admin_user_id", { mode: "number", unsigned: true })
      .notNull()
      .references(() => adminUsers.id, { onDelete: "cascade" }),
    ipHash: varchar("ip_hash", { length: 64 }),
    userAgent: varchar("user_agent", { length: 255 }),
    expiresAt: datetime("expires_at", { mode: "date" }).notNull(),
    lastSeenAt: datetime("last_seen_at", { mode: "date" }).notNull(),
    revokedAt: datetime("revoked_at", { mode: "date" }),
    createdAt: datetime("created_at", { mode: "date" })
      .notNull()
      .default(sql`CURRENT_TIMESTAMP`),
  },
  (table) => [
    uniqueIndex("admin_sessions_token_hash_unique").on(table.tokenHash),
    index("admin_sessions_user_idx").on(table.adminUserId),
    index("admin_sessions_expires_idx").on(table.expiresAt),
  ],
);

/**
 * Throttle ledger for the sign-in endpoint. Rows are written for every attempt
 * (per email **and** per client IP) and counted over a sliding window, so a
 * single IP cannot spray many accounts and a single account cannot be sprayed
 * from many IPs.
 */
export const adminLoginAttempts = mysqlTable(
  "admin_login_attempts",
  {
    id: bigint("id", { mode: "number", unsigned: true }).autoincrement().primaryKey(),
    /** `email:<lowercased>` or `ip:<hash>` — never a raw IP. */
    identifier: varchar("identifier", { length: 190 }).notNull(),
    successful: boolean("successful").notNull().default(false),
    attemptedAt: datetime("attempted_at", { mode: "date" }).notNull(),
  },
  (table) => [index("admin_login_attempts_lookup_idx").on(table.identifier, table.attemptedAt)],
);

/**
 * Key/value store for platform settings. One row per logical group
 * (`contact`, `branding`, …); the JSON payload is validated against a Zod
 * schema on every write and on every read, so a hand-edited row can never
 * reach a page as an unchecked shape.
 */
export const platformSettings = mysqlTable("platform_settings", {
  key: varchar("key", { length: 100 }).primaryKey(),
  value: json("value").notNull(),
  updatedBy: bigint("updated_by", { mode: "number", unsigned: true }).references(
    () => adminUsers.id,
    { onDelete: "set null" },
  ),
  updatedAt: datetime("updated_at", { mode: "date" })
    .notNull()
    .default(sql`CURRENT_TIMESTAMP`)
    .$onUpdate(() => new Date()),
});

/**
 * Append-only audit trail. Never updated, never deleted by application code.
 * `metadata` holds changed field *names* and non-sensitive values only —
 * no passwords, no tokens, no full IP addresses.
 */
export const adminAuditLogs = mysqlTable(
  "admin_audit_logs",
  {
    id: bigint("id", { mode: "number", unsigned: true }).autoincrement().primaryKey(),
    adminUserId: bigint("admin_user_id", { mode: "number", unsigned: true }).references(
      () => adminUsers.id,
      { onDelete: "set null" },
    ),
    /** Snapshot so the trail survives the account being deleted. */
    actorEmail: varchar("actor_email", { length: 190 }),
    action: varchar("action", { length: 80 }).notNull(),
    target: varchar("target", { length: 120 }),
    metadata: json("metadata"),
    ipHash: varchar("ip_hash", { length: 64 }),
    userAgent: varchar("user_agent", { length: 255 }),
    createdAt: datetime("created_at", { mode: "date" })
      .notNull()
      .default(sql`CURRENT_TIMESTAMP`),
  },
  (table) => [
    index("admin_audit_logs_actor_idx").on(table.adminUserId),
    index("admin_audit_logs_action_idx").on(table.action, table.createdAt),
  ],
);

export type AdminUser = typeof adminUsers.$inferSelect;
export type AdminSession = typeof adminSessions.$inferSelect;
