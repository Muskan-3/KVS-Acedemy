import "server-only";
import { createServerClient, type CookieMethodsServer } from "@supabase/ssr";
import { supabaseEnv } from "./env";

/**
 * Supabase client for signing in and reading the session cookie. Use it only
 * for `auth`; use createServerSupabase() for data. Sign-in runs on the server,
 * so the cookies are hidden from browser scripts (httpOnly).
 */
export function createAuthClient(cookies: CookieMethodsServer) {
  const { url, key } = supabaseEnv();
  return createServerClient(url, key, {
    cookies,
    cookieOptions: { httpOnly: true, sameSite: "lax", secure: process.env.NODE_ENV === "production", path: "/" },
  });
}
