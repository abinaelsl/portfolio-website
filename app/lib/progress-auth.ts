// Server-only auth for the private exam-prep page.
//
// The password is NEVER stored in plaintext and NEVER reaches the browser.
// By default we verify against a scrypt hash (salt below). If the deploy has a
// PROGRESS_PASSWORD env var set, that wins — which is the upgrade path if you
// ever want the secret out of the (public) repo entirely.
//
// NOTE: this repo is public, so the scrypt hash below is public too. It is
// deliberately slow to crack, and the login endpoint is rate-limited, but a
// guessable password is still guessable. Set PROGRESS_PASSWORD on Vercel to
// stop relying on the hash.

import { createHmac, scryptSync, timingSafeEqual } from "node:crypto";
import type { ReadonlyRequestCookies } from "next/dist/server/web/spec-extension/adapters/request-cookies";

const SALT = "6ccbdf0c7a670dd496b7dd555dc514e3";
const HASH =
  "4b7e4925f2adc274859283b3b639855a5debb2a141ce7cca349f9e37e56ee9424090b9db52b8d6d2339be495b16ae52cb33768698af0567b3b586ac101870dfd";

export const SESSION_COOKIE = "progress_session";
const APP_SALT = "abinael-progress-session-v1";

function safeEqual(a: string, b: string): boolean {
  const ab = Buffer.from(a, "utf8");
  const bb = Buffer.from(b, "utf8");
  if (ab.length !== bb.length) return false;
  return timingSafeEqual(ab, bb);
}

/** Verify a submitted password. Env var wins over the committed hash. */
export function verifyPassword(input: string): boolean {
  const fromEnv = process.env.PROGRESS_PASSWORD;
  if (fromEnv && fromEnv.length > 0) return safeEqual(input, fromEnv);
  const derived = scryptSync(input, SALT, 64).toString("hex");
  return safeEqual(derived, HASH);
}

/** The opaque session value. Derived, never the password itself. */
function sessionToken(): string {
  const key = process.env.PROGRESS_SESSION_SECRET || HASH;
  return createHmac("sha256", key).update(APP_SALT).digest("hex");
}

export function expectedSessionValue(): string {
  return sessionToken();
}

export function isAuthed(cookies: ReadonlyRequestCookies): boolean {
  const got = cookies.get(SESSION_COOKIE)?.value;
  if (!got) return false;
  return safeEqual(got, sessionToken());
}

export const SESSION_MAX_AGE = 60 * 60 * 24 * 30; // 30 days
