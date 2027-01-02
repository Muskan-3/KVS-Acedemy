import "server-only";
import { createServerClient, type CookieMethodsServer } from "@supabase/ssr";

/** Student logins have their own cookie, so they never mix with an admin login in the same browser. */
const STUDENT_COOKIE = "kvs-chat";

/** True only for keys that are safe to send to a browser. */
function isPublicKey(key: string): boolean {
  if (key.startsWith("sb_publishable_")) return true;
  try {
    return JSON.parse(Buffer.from(key.split(".")[1], "base64url").toString()).role === "anon"; // Older key format.
  } catch {
    return false;
  }
}

/** Chat settings, or null if they are not filled in yet. The URL and key are sent to the browser. */
export function chatEnv() {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_PUBLISHABLE_KEY;
  const siteUrl = process.env.SITE_URL?.replace(/\/+$/, "");
  if (!url || !key || !siteUrl) return null;
  if (!isPublicKey(key)) {
    console.error("[chat] SUPABASE_PUBLISHABLE_KEY is not a publishable key, so chat is turned off.");
    return null;
  }
  return { url, key, siteUrl };
}

/**
 * Supabase client that acts as the signed-in student or admin, limited by Row
 * Level Security. It never uses the secret key. Cookies are hidden from browser scripts.
 */
export function createChatClient(cookies: CookieMethodsServer, role: "student" | "admin") {
  const env = chatEnv();
  if (!env) throw new Error("Chat needs SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY and SITE_URL.");
  return createServerClient(env.url, env.key, {
    cookies,
    cookieOptions: {
      ...(role === "student" && { name: STUDENT_COOKIE }),
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
    },
  });
}
