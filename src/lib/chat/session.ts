import "server-only";
import { cookies } from "next/headers";
import { connection } from "next/server";
import { cache } from "react";
import { chatEnv, createChatClient } from "../supabase/chat";
import { CHAT_USER_COLUMNS, type ChatUser } from "./types";

export async function createChatSession(role: "student" | "admin") {
  const store = await cookies();
  return createChatClient(
    {
      getAll: () => store.getAll(),
      setAll(list) {
        try {
          list.forEach(({ name, value, options }) => store.set(name, value, options));
        } catch {
          // Pages can't set cookies; src/proxy.ts refreshes the session instead.
        }
      },
    },
    role,
  );
}

/** The student signed in to the chat, checked with Supabase Auth on every request. */
export const getStudent = cache(async (): Promise<{ id: string; email: string } | null> => {
  await connection();
  if (!chatEnv()) return null;
  const { data } = await (await createChatSession("student")).auth.getUser();
  return data.user ? { id: data.user.id, email: data.user.email ?? "" } : null;
});

/** The student's saved details, or null if they have not filled in the form yet. */
export async function getChatProfile(userId: string): Promise<ChatUser | null> {
  const { data, error } = await (await createChatSession("student"))
    .from("chat_users")
    .select(CHAT_USER_COLUMNS)
    .eq("user_id", userId)
    .maybeSingle();
  if (error) throw new Error(`Could not read chat_users: ${error.code ?? ""} ${error.message}`);
  return data as ChatUser | null;
}

/**
 * Gives the page's script the user's own short-lived login token, which
 * Supabase Realtime needs. Check who the user is before calling this.
 */
export async function tokenResponse(request: Request, role: "student" | "admin", userId: string | undefined) {
  const headers = { "Cache-Control": "private, no-store" };
  const site = request.headers.get("sec-fetch-site");
  if (site && site !== "same-origin") return Response.json({ error: "Not allowed" }, { status: 403, headers });
  const { data } = userId ? await (await createChatSession(role)).auth.getSession() : { data: { session: null } };
  if (!data.session) {
    return Response.json({ error: "Signed out" }, { status: 401, headers });
  }
  const expiresIn = (data.session.expires_at ?? 0) - Math.floor(Date.now() / 1000);
  return Response.json({ token: data.session.access_token, userId, expiresIn }, { headers });
}
