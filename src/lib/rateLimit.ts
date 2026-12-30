import "server-only";
import { headers } from "next/headers";

/**
 * Limits how often one IP address can do something. Kept in memory, so it
 * resets on restart and is separate on each server instance.
 */
export function createIpLimiter({ max, windowMs }: { max: number; windowMs: number }) {
  const recentByIp = new Map<string, number[]>();

  /** Counts this request and returns true if the visitor is over the limit. */
  return async function limitReached(): Promise<boolean> {
    const ip = (await headers()).get("x-forwarded-for")?.split(",")[0].trim();
    if (!ip) return false;

    const now = Date.now();
    for (const [key, times] of recentByIp) {
      if (now - times[times.length - 1] > windowMs) recentByIp.delete(key);
    }
    const times = (recentByIp.get(ip) ?? []).filter((t) => now - t <= windowMs);
    if (times.length >= max) return true;
    recentByIp.set(ip, [...times, now]);
    return false;
  };
}
