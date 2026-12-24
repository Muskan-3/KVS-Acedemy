import "server-only";
import { createClient } from "@supabase/supabase-js";

/**
 * Supabase client using the secret key, which bypasses Row Level Security.
 * Use it only in server code; the "server-only" import makes the build fail if
 * a browser component ever imports this file.
 */
export function createServerSupabase() {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SECRET_KEY;
  if (!url || !key) {
    throw new Error("SUPABASE_URL or SUPABASE_SECRET_KEY is missing. Add both to .env.local and restart the server.");
  }
  return createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false } });
}
