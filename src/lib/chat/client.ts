"use client";

import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import type { ChatConfig } from "./types";

const clients = new Map<string, SupabaseClient>();

/**
 * Supabase client for the chat, acting as the signed-in user. Row Level Security
 * decides what it can read. Call it only from effects and event handlers.
 */
export function chatClient({ url, key, tokenPath, userId }: ChatConfig): SupabaseClient {
  const id = `${tokenPath} ${userId}`;
  const existing = clients.get(id);
  if (existing) return existing;

  let current: { token: string; renewAt: number } | null = null;
  let loading: Promise<string> | null = null;

  async function load(): Promise<string> {
    const response = await fetch(tokenPath, { cache: "no-store" });
    const data = await response.json().catch(() => null);
    // The login can change in another tab; never act as someone this page wasn't opened for.
    if (!response.ok || data?.userId !== userId) throw new Error("signed_out");
    current = { token: data.token, renewAt: Date.now() + (data.expiresIn - 60) * 1000 };
    return data.token;
  }

  const client = createClient(url, key, {
    accessToken: async () => {
      if (current && Date.now() < current.renewAt) return current.token;
      loading ??= load().finally(() => (loading = null));
      return loading;
    },
  });
  clients.set(id, client);
  return client;
}

let channelCount = 0;

/**
 * Calls `onRow` for each new or changed row the user may read. `onStatus(true)`
 * runs on every (re)connection: load the rows again then, to fill any gap.
 */
export function watchTable<T>(
  client: SupabaseClient,
  table: "chat_users" | "chat_messages",
  onlyUser: string | undefined,
  onRow: (row: T) => void,
  onStatus: (live: boolean) => void,
): () => void {
  const filter = onlyUser ? { filter: `user_id=eq.${onlyUser}` } : {};
  const receive = (payload: { new: unknown }) => onRow(payload.new as T);
  const channel = client
    .channel(`${table}-${++channelCount}`, { config: { postgres_changes_options: { wait: true } } })
    .on("postgres_changes", { event: "INSERT", schema: "public", table, ...filter }, receive)
    .on("postgres_changes", { event: "UPDATE", schema: "public", table, ...filter }, receive)
    .subscribe((status) => onStatus(status === "SUBSCRIBED"));
  return () => void client.removeChannel(channel);
}

/** A message people can act on, from an error thrown by the functions in supabase/chat.sql. */
export function chatError(error: { code?: string; message: string }): string {
  const text = error.message;
  if (text.includes("signed_out")) return "You are signed out. Reload the page and sign in again.";
  if (text.includes("rate_limited")) return "You're sending messages too fast. Wait a minute and try again. The limit is 10 a minute and 100 a day.";
  if (text.includes("blocked")) return "The academy has blocked this chat, so you can't send messages.";
  if (text.includes("not_admin")) return "This account is no longer an admin.";
  console.error("[chat]", error.code ?? "", text);
  return "That didn't work. Check your internet connection and try again.";
}
