import "server-only";
import { headers } from "next/headers";

const MIN_FILL_MS = 3_000;
const WINDOW_MS = 10 * 60_000;
/** Generous, because many families can share one mobile-network IP address. */
const MAX_PER_WINDOW = 10;

const recentByIp = new Map<string, number[]>();

/** Returns a message for the visitor if the submission looks automated. */
export async function checkSpam(meta: unknown): Promise<string | undefined> {
  const { trap, elapsedMs } = (meta ?? {}) as { trap?: unknown; elapsedMs?: unknown };
  // Never pretend a blocked submission was saved: browser autofill could trip this for a real person.
  if (trap !== "") return "This looked like an automated submission, so it was not saved. Please reload the page and try again.";
  if (typeof elapsedMs !== "number" || !(elapsedMs >= MIN_FILL_MS)) {
    return "That was very quick, so it was not saved. Please wait a few seconds and submit again.";
  }
  if (await ipLimitReached()) return "Too many submissions from your connection. Please try again in 10 minutes.";
}

/**
 * Kept in memory, so it resets on restart and is separate on each server
 * instance. The phone-number limit in submit.ts is stored in the database.
 */
async function ipLimitReached(): Promise<boolean> {
  const ip = (await headers()).get("x-forwarded-for")?.split(",")[0].trim();
  if (!ip) return false;

  const now = Date.now();
  for (const [key, times] of recentByIp) {
    if (now - times[times.length - 1] > WINDOW_MS) recentByIp.delete(key);
  }
  const times = (recentByIp.get(ip) ?? []).filter((t) => now - t <= WINDOW_MS);
  if (times.length >= MAX_PER_WINDOW) return true;
  recentByIp.set(ip, [...times, now]);
  return false;
}
