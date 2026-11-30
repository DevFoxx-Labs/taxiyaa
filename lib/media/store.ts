import "server-only";

import { randomBytes } from "node:crypto";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

import { env } from "@/lib/env";

/**
 * Branding asset storage.
 *
 * Design decisions, all of them security-driven:
 *
 *  - files are written **outside** `public/`, so the web server can never be
 *    tricked into executing or directly serving an upload;
 *  - the extension and the `Content-Type` are chosen by the server from a
 *    fixed allow-list, never taken from the upload;
 *  - the stored filename is random, so an attacker cannot guess or overwrite
 *    another asset, and a re-upload never replaces a file in place;
 *  - the magic bytes are checked against the declared type, so a `.png` that is
 *    really an HTML or SVG payload is rejected before it is written.
 */

export type AllowedImageType = "image/png" | "image/jpeg" | "image/webp" | "image/x-icon";

const ALLOWED: Record<AllowedImageType, { ext: string; magic: number[][] }> = {
  "image/png": { ext: "png", magic: [[0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]] },
  "image/jpeg": { ext: "jpg", magic: [[0xff, 0xd8, 0xff]] },
  "image/webp": { ext: "webp", magic: [[0x52, 0x49, 0x46, 0x46]] }, // "RIFF", WEBP checked below
  "image/x-icon": { ext: "ico", magic: [[0x00, 0x00, 0x01, 0x00]] },
};

/**
 * SVG is deliberately NOT accepted. An SVG is an XML document that can carry
 * `<script>`, external entity references and `xlink:href` fetches; serving one
 * from our own origin is a stored-XSS primitive. Raster only.
 */
export const ACCEPTED_MIME = Object.keys(ALLOWED) as AllowedImageType[];

export const MAX_UPLOAD_BYTES = 512 * 1024; // 512 KB — a logo or favicon, nothing more.

export type StoreResult =
  | { ok: true; publicPath: string }
  | { ok: false; error: string };

function uploadRoot(): string {
  return path.resolve(process.cwd(), env.uploadDir, "branding");
}

function matchesMagic(buffer: Buffer, type: AllowedImageType): boolean {
  const spec = ALLOWED[type];
  const ok = spec.magic.some((signature) =>
    signature.every((byte, index) => buffer[index] === byte),
  );
  if (!ok) return false;
  // RIFF containers are not WebP-specific; bytes 8–11 must spell "WEBP".
  if (type === "image/webp") {
    return buffer.subarray(8, 12).toString("ascii") === "WEBP";
  }
  return true;
}

export async function storeBrandingAsset(file: File): Promise<StoreResult> {
  if (file.size === 0) return { ok: false, error: "The file is empty." };
  if (file.size > MAX_UPLOAD_BYTES) {
    return { ok: false, error: `Keep the file under ${Math.round(MAX_UPLOAD_BYTES / 1024)} KB.` };
  }

  const declared = file.type as AllowedImageType;
  if (!ACCEPTED_MIME.includes(declared)) {
    return { ok: false, error: "Only PNG, JPEG, WebP or ICO files are accepted (SVG is not)." };
  }

  const buffer = Buffer.from(await file.arrayBuffer());
  // Re-check the real size: `File.size` is client-supplied metadata.
  if (buffer.byteLength > MAX_UPLOAD_BYTES) {
    return { ok: false, error: "The file is larger than it claimed to be." };
  }
  if (!matchesMagic(buffer, declared)) {
    return { ok: false, error: "That file's contents do not match its type." };
  }

  const name = `${randomBytes(16).toString("hex")}.${ALLOWED[declared].ext}`;
  const dir = uploadRoot();
  await mkdir(dir, { recursive: true });
  await writeFile(path.join(dir, name), buffer, { mode: 0o640 });

  return { ok: true, publicPath: `/api/media/branding/${name}` };
}

/**
 * Reads a stored asset for the serving route.
 *
 * The filename pattern is the whole defence against traversal: only
 * `<32 hex>.<ext>` is ever resolved, so `..`, absolute paths and encoded
 * separators cannot reach `path.join` at all.
 */
export async function readBrandingAsset(
  filename: string,
): Promise<{ body: Buffer; contentType: string } | null> {
  const match = /^([a-f0-9]{32})\.(png|jpg|webp|ico)$/.exec(filename);
  if (!match) return null;

  const ext = match[2];
  const contentType =
    ext === "png"
      ? "image/png"
      : ext === "jpg"
        ? "image/jpeg"
        : ext === "webp"
          ? "image/webp"
          : "image/x-icon";

  try {
    const body = await readFile(path.join(uploadRoot(), filename));
    return { body, contentType };
  } catch {
    return null;
  }
}
