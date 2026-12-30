import "server-only";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import { cache } from "react";
import { createAuthClient } from "../supabase/auth";
import { createServerSupabase } from "../supabase/server";

export type Admin = { id: string; name: string; email: string };

export async function createSessionClient() {
  const store = await cookies();
  return createAuthClient({
    getAll: () => store.getAll(),
    setAll(list) {
      try {
        list.forEach(({ name, value, options }) => store.set(name, value, options));
      } catch {
        // Pages can't set cookies; src/proxy.ts refreshes the session instead.
      }
    },
  });
}

/** The name stored for this user in the admins table, or null if they are not an admin. */
export async function findAdminName(userId: string): Promise<string | null> {
  const { data, error } = await createServerSupabase()
    .from("admins")
    .select("name")
    .eq("user_id", userId)
    .maybeSingle();
  if (error) throw new Error(`Could not read the admins table: ${error.code ?? ""} ${error.message}`);
  return data?.name ?? null;
}

/** The signed-in admin, checked with Supabase Auth and the admins table on every request. */
export const getAdmin = cache(async (): Promise<Admin | null> => {
  await connection(); // Session checks read the clock, so never run them ahead of a real request.
  const supabase = await createSessionClient();
  const { data } = await supabase.auth.getUser();
  if (!data.user) return null;
  const name = await findAdminName(data.user.id);
  return name ? { id: data.user.id, name, email: data.user.email ?? "" } : null;
});

/** Call this first in every admin page and server action. */
export async function requireAdmin(): Promise<Admin> {
  return (await getAdmin()) ?? redirect("/admin/login");
}
