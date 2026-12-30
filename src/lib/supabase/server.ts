import "server-only";
import { createClient } from "@supabase/supabase-js";
import { supabaseEnv } from "./env";

/**
 * Supabase client using the secret key, which bypasses Row Level Security.
 * Use it only in server code; the "server-only" import makes the build fail if
 * a browser component ever imports this file.
 */
export function createServerSupabase() {
  const { url, key } = supabaseEnv();
  return createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false } });
}
