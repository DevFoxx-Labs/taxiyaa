import assert from "node:assert/strict";
import { test } from "node:test";

import { open, seal } from "./secret-box";

// `env.authSecret` is read lazily at seal/open time, so setting it here is
// early enough even though imports are hoisted.
process.env.AUTH_SECRET ??= "test-secret-test-secret-test-secret-0123456789";

test("seal/open round-trips and uses a fresh IV each time", () => {
  const a = seal("JBSWY3DPEHPK3PXP");
  const b = seal("JBSWY3DPEHPK3PXP");
  assert.notEqual(a, b);
  assert.equal(open(a), "JBSWY3DPEHPK3PXP");
  assert.ok(a.startsWith("v1."));
  assert.ok(a.length < 255, "fits the varchar(255) column");
});

test("tampered ciphertext is rejected", () => {
  const sealed = seal("JBSWY3DPEHPK3PXP");
  const parts = sealed.split(".");
  const body = Buffer.from(parts[3], "base64url");
  body[0] ^= 1;
  parts[3] = body.toString("base64url");
  assert.throws(() => open(parts.join(".")));
  assert.throws(() => open("v0.a.b.c"));
});
