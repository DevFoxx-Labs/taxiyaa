import assert from "node:assert/strict";
import { test } from "node:test";

import {
  base32Decode,
  base32Encode,
  generateRecoveryCode,
  generateTotpSecret,
  hotp,
  normaliseRecoveryCode,
  otpauthUri,
  totpStep,
  verifyTotp,
} from "./totp";

// RFC 6238 Appendix B / RFC 4226 Appendix D shared secret.
const RFC_SECRET = Buffer.from("12345678901234567890", "ascii");
const RFC_SECRET_B32 = base32Encode(RFC_SECRET);

test("base32 round-trips and matches the RFC 4648 vector", () => {
  assert.equal(base32Encode(Buffer.from("foobar")), "MZXW6YTBOI");
  assert.deepEqual(base32Decode("MZXW6YTBOI"), Buffer.from("foobar"));
  assert.deepEqual(base32Decode("mzxw 6ytb-oi"), Buffer.from("foobar"));
  assert.throws(() => base32Decode("1!"));
});

test("HOTP matches RFC 4226 Appendix D", () => {
  const expected = ["755224", "287082", "359152", "969429", "338314", "254676", "287922", "162583", "399871", "520489"];
  expected.forEach((code, counter) => assert.equal(hotp(RFC_SECRET, counter), code));
});

test("TOTP (SHA-1, 8 digits) matches RFC 6238 Appendix B", () => {
  const vectors: [number, string][] = [
    [59, "94287082"],
    [1111111109, "07081804"],
    [1111111111, "14050471"],
    [1234567890, "89005924"],
    [2000000000, "69279037"],
    [20000000000, "65353130"],
  ];
  for (const [seconds, code] of vectors) {
    assert.equal(hotp(RFC_SECRET, totpStep(seconds * 1000), 8), code);
  }
});

test("verifyTotp accepts the current and adjacent steps only, and returns the step", () => {
  const now = 1_800_000_000_000;
  const step = totpStep(now);
  const current = hotp(RFC_SECRET, step);
  assert.equal(verifyTotp(RFC_SECRET_B32, current, now), step);
  assert.equal(verifyTotp(RFC_SECRET_B32, hotp(RFC_SECRET, step - 1), now), step - 1);
  assert.equal(verifyTotp(RFC_SECRET_B32, hotp(RFC_SECRET, step + 1), now), step + 1);
  assert.equal(verifyTotp(RFC_SECRET_B32, hotp(RFC_SECRET, step - 2), now), null);
  assert.equal(verifyTotp(RFC_SECRET_B32, hotp(RFC_SECRET, step + 2), now), null);
});

test("verifyTotp rejects malformed input without throwing", () => {
  const now = Date.now();
  for (const bad of ["", "12345", "1234567", "abcdef", "12 456", "١٢٣٤٥٦"]) {
    assert.equal(verifyTotp(RFC_SECRET_B32, bad, now), null);
  }
});

test("generated secrets are 160-bit and unique", () => {
  const a = generateTotpSecret();
  const b = generateTotpSecret();
  assert.equal(base32Decode(a).length, 20);
  assert.notEqual(a, b);
});

test("recovery codes: format, normalisation, uniqueness", () => {
  const codes = new Set(Array.from({ length: 200 }, generateRecoveryCode));
  assert.equal(codes.size, 200);
  for (const code of codes) {
    assert.match(code, /^[A-HJKMNP-Z2-9]{5}-[A-HJKMNP-Z2-9]{5}$/);
    assert.equal(normaliseRecoveryCode(code.toLowerCase().replace("-", " ")), code.replace("-", ""));
  }
  assert.equal(normaliseRecoveryCode("ABCDE-FGHI"), null); // too short
  assert.equal(normaliseRecoveryCode("ABCDE-FGHI0"), null); // 0 is not in the alphabet
});

test("otpauth URI carries issuer, label and parameters", () => {
  const uri = otpauthUri("JBSWY3DPEHPK3PXP", "owner@example.com");
  assert.ok(uri.startsWith("otpauth://totp/Taxiyaa%20Admin%3Aowner%40example.com?"));
  const params = new URL(uri).searchParams;
  assert.equal(params.get("secret"), "JBSWY3DPEHPK3PXP");
  assert.equal(params.get("issuer"), "Taxiyaa Admin");
  assert.equal(params.get("digits"), "6");
  assert.equal(params.get("period"), "30");
});
