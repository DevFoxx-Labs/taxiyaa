/**
 * Creates or resets an admin account.
 *
 *   pnpm admin:create --email you@taxiyaa.com --name "Your Name" [--role super_admin]
 *   pnpm admin:create --email you@taxiyaa.com --reset-password
 *   pnpm admin:create --email you@taxiyaa.com --name "…" --generate
 *   pnpm admin:create --email you@taxiyaa.com --reset-mfa   (lost phone + codes)
 *
 * Why a CLI and not a sign-up page: a self-service registration route on an
 * admin panel is a permanent hole — anyone who finds the URL becomes an admin.
 * There is no public sign-up anywhere in this app by design, so the first
 * account has to be created by someone with shell access to the server.
 *
 * The password is never passed as an argument (it would land in shell history
 * and in the process list). It is read from the terminal with echo off, or
 * generated with `--generate` and printed once.
 *
 * The file is `.mts` rather than `.ts` because the package is CommonJS, and
 * `tsx` would otherwise refuse the top-level `await`s this needs.
 */

// MUST be first: populates process.env before `lib/db` is evaluated, since
// imports run before any statement in this file. See scripts/load-env.mts.
import "./load-env.mjs";

import { randomBytes } from "node:crypto";
import { createInterface } from "node:readline";
import { stdin, stdout } from "node:process";

import { eq } from "drizzle-orm";

import { passwordSchema } from "../app/admin/login/schema";
import { hashPassword } from "../lib/auth/crypto";
import { db, pool } from "../lib/db";
import { adminAuditLogs, adminRecoveryCodes, adminSessions, adminUsers } from "../lib/db/schema";

type Args = {
  email?: string;
  name?: string;
  role?: string;
  resetPassword?: boolean;
  generate?: boolean;
  resetMfa?: boolean;
};

function parseArgs(argv: string[]): Args {
  const args: Args = {};
  for (let i = 0; i < argv.length; i += 1) {
    const token = argv[i];
    if (token === "--email") args.email = argv[++i];
    else if (token === "--name") args.name = argv[++i];
    else if (token === "--role") args.role = argv[++i];
    else if (token === "--reset-password") args.resetPassword = true;
    else if (token === "--generate") args.generate = true;
    else if (token === "--reset-mfa") args.resetMfa = true;
  }
  return args;
}

/** Reads a line without echoing it, so the password never appears on screen. */
function promptHidden(question: string): Promise<string> {
  return new Promise((resolve) => {
    const rl = createInterface({ input: stdin, output: stdout, terminal: true });
    const asMutable = rl as unknown as { _writeToOutput?: (s: string) => void };
    stdout.write(question);
    asMutable._writeToOutput = () => {};
    rl.question("", (answer) => {
      rl.close();
      stdout.write("\n");
      resolve(answer);
    });
  });
}

/** 18 random bytes in base64url ≈ 144 bits, plus the characters the policy wants. */
function generatePassword(): string {
  return `${randomBytes(18).toString("base64url")}aA1!`;
}

async function main(): Promise<void> {
  const args = parseArgs(process.argv.slice(2));

  const email = args.email?.trim().toLowerCase();
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    throw new Error("Pass a valid --email address.");
  }

  if (args.resetMfa) {
    const target = await db
      .select({ id: adminUsers.id })
      .from(adminUsers)
      .where(eq(adminUsers.email, email))
      .limit(1);
    if (!target[0]) throw new Error(`${email} does not exist.`);
    const now = new Date();
    // One transaction: the authenticator, every recovery code and every
    // session go together, so a half-reset account cannot exist.
    await db.transaction(async (tx) => {
      await tx
        .update(adminUsers)
        .set({ totpSecretEncrypted: null, totpEnabledAt: null, totpLastStep: null })
        .where(eq(adminUsers.id, target[0].id));
      await tx.delete(adminRecoveryCodes).where(eq(adminRecoveryCodes.adminUserId, target[0].id));
      await tx.update(adminSessions).set({ revokedAt: now }).where(eq(adminSessions.adminUserId, target[0].id));
    });
    await db.insert(adminAuditLogs).values({
      action: "auth.mfa_reset",
      actorEmail: "cli",
      target: `admin_user:${target[0].id}`,
      metadata: { via: "create-admin --reset-mfa" },
      createdAt: now,
    });
    stdout.write(
      `\n✅ Two-step sign-in reset for ${email}; all sessions revoked.\n   The next sign-in will ask to set up a new authenticator.\n\n`,
    );
    return;
  }

  const role = args.role ?? "super_admin";
  if (role !== "super_admin" && role !== "admin") {
    throw new Error('--role must be "super_admin" or "admin".');
  }

  const existing = await db
    .select({ id: adminUsers.id })
    .from(adminUsers)
    .where(eq(adminUsers.email, email))
    .limit(1);

  let password: string;
  const generated = Boolean(args.generate);

  if (generated) {
    password = generatePassword();
  } else {
    password = await promptHidden("New password (min 12 chars, mixed case, digit, symbol): ");
    const confirm = await promptHidden("Confirm password: ");
    if (password !== confirm) throw new Error("The two passwords do not match.");
  }

  const checked = passwordSchema.safeParse(password);
  if (!checked.success) {
    throw new Error(`Password rejected: ${checked.error.issues.map((i) => i.message).join("; ")}`);
  }

  const passwordHash = await hashPassword(password);
  const now = new Date();

  if (existing[0]) {
    if (!args.resetPassword) {
      throw new Error(
        `${email} already exists. Re-run with --reset-password to set a new password for it.`,
      );
    }

    await db
      .update(adminUsers)
      .set({
        passwordHash,
        passwordChangedAt: now,
        failedLoginCount: 0,
        lockedUntil: null,
        isActive: true,
        ...(args.name ? { name: args.name.trim() } : {}),
      })
      .where(eq(adminUsers.id, existing[0].id));

    // A password reset must invalidate every live session for that account,
    // otherwise a stolen cookie survives the thing meant to kill it.
    await db
      .update(adminSessions)
      .set({ revokedAt: now })
      .where(eq(adminSessions.adminUserId, existing[0].id));

    stdout.write(`\n✅ Password reset for ${email}; all of its sessions were revoked.\n`);
  } else {
    const name = args.name?.trim();
    if (!name) throw new Error("Pass --name for a new account.");

    await db.insert(adminUsers).values({
      name,
      email,
      passwordHash,
      role,
      isActive: true,
      passwordChangedAt: now,
    });

    stdout.write(`\n✅ Created ${role} account ${email}.\n`);
  }

  if (generated) {
    stdout.write(`\n   Password: ${password}\n`);
    stdout.write("   This is shown once. Store it in a password manager now.\n");
  }

  stdout.write("\n   Sign in at /admin/login\n\n");
}

main()
  .catch((error: unknown) => {
    stdout.write(`\n❌ ${error instanceof Error ? error.message : String(error)}\n\n`);
    process.exitCode = 1;
  })
  .finally(() => pool.end());
