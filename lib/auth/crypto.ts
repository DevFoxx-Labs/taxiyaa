import {
  createHmac,
  randomBytes,
  randomUUID,
  scrypt as scryptCb,
  timingSafeEqual,
} from "node:crypto";
import { promisify } from "node:util";

import { env } from "@/lib/env";

const scrypt = promisify(scryptCb) as (
  password: string | Buffer,
  salt: string | Buffer,
  keylen: number,
  options: { N: number; r: number; p: number; maxmem: number },
) => Promise<Buffer>;

/**
 * scrypt parameters.
 *
 * N = 2^16, r = 8, p = 1 is the OWASP-recommended scrypt setting (≈64 MB of
 * memory per hash), which is why `maxmem` has to be raised above Node's 32 MB
 * default. Changing these numbers does not break existing hashes: the
 * parameters are encoded in the stored string and used when verifying.
 */
const SCRYPT = { N: 2 ** 16, r: 8, p: 1, keyLen: 64, maxmem: 160 * 1024 * 1024 } as const;

/**
 * Hashes a password as `scrypt$N$r$p$salt$hash` (base64url parts).
 *
 * The secret pepper from AUTH_SECRET is mixed in via HMAC before hashing, so a
 * stolen database alone is not enough to run an offline cracking job — the
 * attacker also needs the application secret.
 */
export async function hashPassword(password: string): Promise<string> {
  const salt = randomBytes(16);
  const derived = await scrypt(pepper(password), salt, SCRYPT.keyLen, SCRYPT);
  return [
    "scrypt",
    SCRYPT.N,
    SCRYPT.r,
    SCRYPT.p,
    salt.toString("base64url"),
    derived.toString("base64url"),
  ].join("$");
}

/** Constant-time password check. Returns false for any malformed stored hash. */
export async function verifyPassword(password: string, stored: string): Promise<boolean> {
  const parts = stored.split("$");
  if (parts.length !== 6 || parts[0] !== "scrypt") return false;

  const N = Number.parseInt(parts[1], 10);
  const r = Number.parseInt(parts[2], 10);
  const p = Number.parseInt(parts[3], 10);
  if (!Number.isFinite(N) || !Number.isFinite(r) || !Number.isFinite(p)) return false;

  let salt: Buffer;
  let expected: Buffer;
  try {
    salt = Buffer.from(parts[4], "base64url");
    expected = Buffer.from(parts[5], "base64url");
  } catch {
    return false;
  }
  if (salt.length === 0 || expected.length === 0) return false;

  let derived: Buffer;
  try {
    derived = await scrypt(pepper(password), salt, expected.length, {
      N,
      r,
      p,
      maxmem: SCRYPT.maxmem,
    });
  } catch {
    return false;
  }

  return derived.length === expected.length && timingSafeEqual(derived, expected);
}

function pepper(password: string): Buffer {
  return createHmac("sha256", env.authSecret).update(password, "utf8").digest();
}

/**
 * Burns roughly the same CPU as a real password check.
 *
 * Called when the submitted email does not exist, so "unknown account" and
 * "wrong password" take comparable time and the login endpoint cannot be used
 * to enumerate which email addresses are admins.
 */
export async function fakeVerifyDelay(): Promise<void> {
  await scrypt(pepper("decoy"), randomBytes(16), SCRYPT.keyLen, SCRYPT);
}

/** 256 bits of entropy, URL-safe — used as the raw session token. */
export function generateToken(): string {
  return randomBytes(32).toString("base64url");
}

export function generateId(): string {
  return randomUUID();
}

/**
 * Keyed digest for values that must be looked up but never read back:
 * session tokens and client IP addresses. HMAC rather than a bare SHA-256 so
 * that a leaked table cannot be reversed with a rainbow table of IPv4 space.
 */
export function keyedDigest(value: string): string {
  return createHmac("sha256", env.authSecret).update(value, "utf8").digest("hex");
}

/** Constant-time comparison for CSRF tokens and other opaque strings. */
export function safeEqual(a: string, b: string): boolean {
  const bufA = Buffer.from(a, "utf8");
  const bufB = Buffer.from(b, "utf8");
  if (bufA.length !== bufB.length) return false;
  return timingSafeEqual(bufA, bufB);
}
