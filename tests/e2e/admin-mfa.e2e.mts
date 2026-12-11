// End-to-end check of the admin MFA flow against a running LOCAL dev server
// (http://localhost:3000), submitting the forms exactly as a no-JavaScript
// browser would (Server Action progressive enhancement). 27 checks: enrolment,
// recovery-codes page, replay, recovery-code reuse, attempt limit, redirects.
//
// Local only — it signs in many times and trips the throttle for its account.
//   1. pnpm admin:create --email e2e-mfa@taxiyaa.test --name "E2E" --generate
//      and put the printed password in a file outside the repo;
//   2. pnpm dev   (in another terminal)
//   3. pnpm tsx tests/e2e/admin-mfa.e2e.mts e2e-mfa@taxiyaa.test <password-file>
//   4. delete the test account afterwards (it is fully enrolled now).
// Each run needs a fresh account: it enrols the account it is given.
import { readFileSync } from "node:fs";
import { base32Decode, hotp, totpStep } from "../../lib/auth/totp";

const BASE = "http://localhost:3000";
const [email, pwFile] = process.argv.slice(2);
const password = readFileSync(pwFile, "utf8").trim();

let failures = 0;
function check(name: string, ok: boolean, detail = "") {
  if (!ok) failures += 1;
  console.log(`${ok ? "PASS" : "FAIL"}  ${name}${detail ? `  (${detail})` : ""}`);
}

class Jar {
  cookies = new Map<string, string>();
  store(res: Response) {
    for (const line of res.headers.getSetCookie()) {
      const [pair, ...attrs] = line.split(";");
      const i = pair.indexOf("=");
      const name = pair.slice(0, i).trim();
      const value = pair.slice(i + 1).trim();
      const expired = attrs.some((a) => /max-age=0/i.test(a)) || value === "";
      if (expired) this.cookies.delete(name);
      else this.cookies.set(name, value);
    }
  }
  header() {
    return [...this.cookies].map(([k, v]) => `${k}=${v}`).join("; ");
  }
  has(name: string) {
    return this.cookies.has(name);
  }
}

async function get(jar: Jar, path: string) {
  const res = await fetch(BASE + path, { redirect: "manual", headers: { cookie: jar.header() } });
  jar.store(res);
  return {
    status: res.status,
    location: res.headers.get("location") ?? "",
    html: res.status === 200 ? (await res.text()).replace(/<!-- -->/g, "") : "",
  };
}

function decode(s: string) {
  return s.replace(/&quot;/g, '"').replace(/&amp;/g, "&").replace(/&#x27;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">");
}

function hiddenFields(html: string): [string, string][] {
  const form = html.match(/<form[\s\S]*?<\/form>/)?.[0] ?? "";
  const out: [string, string][] = [];
  for (const m of form.matchAll(/<input type="hidden" name="([^"]+)"(?: value="([^"]*)")?\/>/g)) {
    out.push([decode(m[1]), decode(m[2] ?? "")]);
  }
  return out;
}

/** Picks the form that contains `marker` (default: the first form). */
function pickForm(html: string, marker?: string): string {
  const forms = html.match(/<form[\s\S]*?<\/form>/g) ?? [];
  return (marker ? forms.find((f) => f.includes(marker)) : forms[0]) ?? "";
}

async function submit(jar: Jar, path: string, fields: Record<string, string>, marker?: string) {
  const page = await get(jar, path);
  const body = new FormData();
  for (const [k, v] of hiddenFields(pickForm(page.html, marker))) if (!(k in fields)) body.append(k, v);
  for (const [k, v] of Object.entries(fields)) body.append(k, v);
  const res = await fetch(BASE + path, {
    method: "POST",
    redirect: "manual",
    body,
    headers: { cookie: jar.header(), origin: BASE, "sec-fetch-site": "same-origin" },
  });
  jar.store(res);
  return {
    status: res.status,
    location: res.headers.get("location") ?? "",
    html: res.status === 200 ? decode(await res.text()).replace(/<!-- -->/g, "") : "",
  };
}

const CODE_RE = /\b[A-HJKMNP-Z2-9]{5}-[A-HJKMNP-Z2-9]{5}\b/g;

const code = (secret: string, step: number) => hotp(base32Decode(secret), step);

// ── A. wrong password ────────────────────────────────────────────────────────
{
  const jar = new Jar();
  const r = await submit(jar, "/admin/login", { email, password: password + "x" });
  check("A wrong password → generic error, no cookies", r.status === 200 && r.html.includes("Those credentials are not valid.") && jar.cookies.size === 0);
}

// ── B–H. first sign-in: enrolment ────────────────────────────────────────────
const jar1 = new Jar();
const b = await submit(jar1, "/admin/login", { email, password });
check("B correct password → 303 to MFA step", b.status === 303 && b.location.startsWith("/admin/login/mfa"), `${b.status} ${b.location}`);
check("B issues challenge cookie, NOT a session", jar1.has("__Host-taxiyaa_admin_mfa") && !jar1.has("__Host-taxiyaa_admin_session"));

const c = await get(jar1, "/admin");
check("C /admin with only a challenge → redirect to login", c.status === 307 && c.location.includes("/admin/login"), `${c.status} ${c.location}`);

const d = await get(jar1, "/admin/login/mfa");
const key = d.html.match(/<code[^>]*>([A-Z2-7 ]{20,})<\/code>/)?.[1]?.replace(/ /g, "") ?? "";
check("D enrolment page shows setup key", d.status === 200 && d.html.includes("Set up two-step sign-in") && key.length === 32, `key length ${key.length}`);
check("D otpauth link present", d.html.includes("otpauth://totp/"));

const step = totpStep(Date.now());
let wrong = "000000";
for (const s of [step - 1, step, step + 1]) if (code(key, s) === wrong) wrong = "111111";
const e = await submit(jar1, "/admin/login/mfa", { code: wrong });
check("E wrong enrolment code → error with attempts left", e.status === 200 && /4 attempts left/.test(e.html));

const enrolStep = totpStep(Date.now());
const enrolCode = code(key, enrolStep);
const f = await submit(jar1, "/admin/login/mfa", { code: enrolCode });
check("F correct code → 303 to recovery-codes page", f.status === 303 && f.location === "/admin/login/recovery-codes", `${f.status} ${f.location}`);
check("F session + sealed codes cookie set, challenge cleared", jar1.has("__Host-taxiyaa_admin_session") && jar1.has("__Host-taxiyaa_admin_codes") && !jar1.has("__Host-taxiyaa_admin_mfa"));
const codesCookie = jar1.cookies.get("__Host-taxiyaa_admin_codes") ?? "";
check("F codes cookie is encrypted (no plain codes inside)", !CODE_RE.test(decodeURIComponent(codesCookie)) && codesCookie.startsWith("v1."));
CODE_RE.lastIndex = 0;

const f2 = await get(jar1, "/admin/login/recovery-codes");
const recovery = [...new Set(f2.html.match(CODE_RE) ?? [])];
check("F2 recovery-codes page shows 10 codes", f2.status === 200 && recovery.length === 10, `found ${recovery.length}, status ${f2.status} ${f2.location}`);
const f3 = await get(jar1, "/admin/login/recovery-codes");
check("F3 refresh before acknowledging still shows the same codes", [...new Set(f3.html.match(CODE_RE) ?? [])].join() === recovery.join());

const stranger = new Jar();
stranger.cookies.set("__Host-taxiyaa_admin_codes", codesCookie);
const f4 = await get(stranger, "/admin/login/recovery-codes");
check("F4 codes cookie without a session → redirect to login, nothing shown", f4.status === 307 && f4.location.includes("/admin/login"), `${f4.status} ${f4.location}`);

const f5 = await submit(jar1, "/admin/login/recovery-codes", {}, "I have saved them");
check("F5 'I have saved them' → 303 /admin, codes cookie deleted", f5.status === 303 && f5.location === "/admin" && !jar1.has("__Host-taxiyaa_admin_codes"), `${f5.status} ${f5.location}`);
const f6 = await get(jar1, "/admin/login/recovery-codes");
check("F6 codes page after acknowledging → redirect, codes gone", f6.status === 307 && f6.location === "/admin", `${f6.status} ${f6.location}`);

const g = await get(jar1, "/admin");
check("G /admin with session → 200", g.status === 200, String(g.status));
const h = await get(jar1, "/admin/account");
check("H account page shows MFA card with 10 of 10 codes", h.status === 200 && h.html.includes("Two-step sign-in") && h.html.includes("10 of 10"), String(h.status));
const h2 = await submit(jar1, "/admin/account", { code: "123456" === code(key, totpStep(Date.now())) ? "654321" : "123456" }, 'name="code"');
check("H2 regenerate codes with a wrong code → refused", h2.status === 200 && h2.html.includes("That code is not valid"), String(h2.status));

// ── I–K. second sign-in: verify + replay ─────────────────────────────────────
const jar2 = new Jar();
await submit(jar2, "/admin/login", { email, password });
const i = await get(jar2, "/admin/login/mfa");
check("I second sign-in asks for code only (no setup key)", i.html.includes("Enter the 6-digit code") && !i.html.includes("Set up two-step sign-in"));

if (totpStep(Date.now()) <= enrolStep + 1) {
  const j = await submit(jar2, "/admin/login/mfa", { code: enrolCode });
  check("J replaying the enrolment code → refused", j.status === 200 && j.html.includes("That code is not valid"), `${j.status} ${j.location}`);
} else {
  console.log("SKIP  J replay (too slow: the step left the window)");
}
const k = await submit(jar2, "/admin/login/mfa", { code: code(key, enrolStep + 1) });
check("K next-step code → signed in (303 /admin)", k.status === 303 && k.location === "/admin" && jar2.has("__Host-taxiyaa_admin_session"), `${k.status} ${k.location}`);

// ── L–N. recovery codes, reuse, attempt limit ───────────────────────────────
const jar3 = new Jar();
await submit(jar3, "/admin/login", { email, password });
const l = await submit(jar3, "/admin/login/mfa", { mode: "recovery", code: recovery[0].toLowerCase() });
check("L recovery code (lower-case) → signed in", l.status === 303 && l.location === "/admin" && jar3.has("__Host-taxiyaa_admin_session"), `${l.status} ${l.location}`);
const l2 = await get(jar3, "/admin/account");
check("L account page now shows 9 of 10", l2.html.includes("9 of 10"));

const jar4 = new Jar();
await submit(jar4, "/admin/login", { email, password });
const m = await submit(jar4, "/admin/login/mfa", { mode: "recovery", code: recovery[0] });
check("M reused recovery code → refused", m.status === 200 && m.html.includes("That code is not valid"), `${m.status}`);
let last = m;
for (let n = 0; n < 4; n += 1) last = await submit(jar4, "/admin/login/mfa", { code: wrong });
check("N 5th failed attempt → back to password, challenge cleared", last.status === 303 && last.location === "/admin/login" && !jar4.has("__Host-taxiyaa_admin_mfa"), `${last.status} ${last.location}`);
const o = await get(jar4, "/admin/login/mfa");
check("O MFA page without a live challenge → redirect", o.status === 307 && o.location.includes("/admin/login"), `${o.status}`);

// Session from G is used by the caller after an MFA reset.
console.log(`SESSION_FOR_RESET_CHECK=${jar1.header()}`);
console.log(failures === 0 ? "\nALL CHECKS PASSED" : `\n${failures} CHECK(S) FAILED`);
process.exitCode = failures === 0 ? 0 : 1;
