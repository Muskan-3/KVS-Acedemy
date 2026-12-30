import "server-only";
import { createIpLimiter } from "../rateLimit";

const MIN_FILL_MS = 3_000;

/** Generous, because many families can share one mobile-network IP address. */
const ipLimitReached = createIpLimiter({ max: 10, windowMs: 10 * 60_000 });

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
