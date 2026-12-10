import { createCipheriv, createDecipheriv, hkdfSync, randomBytes } from "node:crypto";

import { env } from "@/lib/env";

/**
 * Authenticated encryption (AES-256-GCM) for small secrets stored in the
 * database — today the admins' TOTP secrets.
 *
 * The key is derived from AUTH_SECRET with HKDF and a purpose label, so it is
 * never the same bytes as the HMAC/pepper key and a database dump alone does
 * not reveal any authenticator secret.
 *
 * Format: `v1.<iv>.<tag>.<ciphertext>` (base64url). The version prefix leaves
 * room to rotate to a dedicated key later without breaking stored rows.
 */

const VERSION = "v1";
const INFO = "taxiyaa/secret-box/v1";

function key(): Buffer {
  return Buffer.from(hkdfSync("sha256", env.authSecret, "taxiyaa-secret-box", INFO, 32));
}

export function seal(plaintext: string): string {
  const iv = randomBytes(12);
  const cipher = createCipheriv("aes-256-gcm", key(), iv);
  const body = Buffer.concat([cipher.update(plaintext, "utf8"), cipher.final()]);
  return [VERSION, iv.toString("base64url"), cipher.getAuthTag().toString("base64url"), body.toString("base64url")].join(".");
}

/** Throws if the value was tampered with or sealed under another key. */
export function open(sealed: string): string {
  const [version, iv, tag, body] = sealed.split(".");
  if (version !== VERSION || !iv || !tag || !body) throw new Error("Unrecognised sealed value.");
  const decipher = createDecipheriv("aes-256-gcm", key(), Buffer.from(iv, "base64url"));
  decipher.setAuthTag(Buffer.from(tag, "base64url"));
  return Buffer.concat([decipher.update(Buffer.from(body, "base64url")), decipher.final()]).toString("utf8");
}
