"use client";

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { chatClient, chatError, watchTable } from "./client";
import { CHAT_MESSAGE_COLUMNS, CHAT_USER_COLUMNS, type ChatConfig, type ChatMessage, type ChatUser } from "./types";

const PAGE = 50;
/** While live updates are down, check for changes this often instead. */
const FALLBACK_MS = 15_000;

function subscribeToVisibility(onChange: () => void) {
  document.addEventListener("visibilitychange", onChange);
  return () => document.removeEventListener("visibilitychange", onChange);
}

export const useTabVisible = () =>
  useSyncExternalStore(subscribeToVisibility, () => document.visibilityState === "visible", () => true);

/** Runs `load` now, and again regularly while live updates are down. */
function useFallback(live: boolean, load: () => void) {
  useEffect(() => {
    if (live) return;
    const timer = setInterval(load, FALLBACK_MS);
    return () => clearInterval(timer);
  }, [live, load]);
}

/** One conversation's messages, oldest first, kept up to date. */
export function useMessages(config: ChatConfig, userId: string) {
  const [messages, setMessages] = useState<ChatMessage[] | null>(null);
  const [hasOlder, setHasOlder] = useState(false);
  const [live, setLive] = useState(false);
  const [error, setError] = useState("");

  const add = useCallback((rows: ChatMessage[]) => {
    setMessages((old) => {
      const byId = new Map((old ?? []).map((m) => [m.id, m]));
      rows.forEach((m) => byId.set(m.id, m));
      return [...byId.values()].sort((a, b) => a.id - b.id);
    });
  }, []);

  const fetchPage = useCallback(
    async (before?: number) => {
      let query = chatClient(config).from("chat_messages").select(CHAT_MESSAGE_COLUMNS).eq("user_id", userId);
      if (before) query = query.lt("id", before);
      const { data, error } = await query.order("id", { ascending: false }).limit(PAGE);
      setError(error ? chatError(error) : "");
      return error ? null : (data as ChatMessage[]);
    },
    [config, userId],
  );

  const loadLatest = useCallback(async () => {
    const rows = await fetchPage();
    if (!rows) return;
    const oldest = rows.at(-1)?.id ?? 0;
    setMessages((old) => {
      // After a long break the newest page may not join up with what is shown, so start again from it.
      const joins = rows.length < PAGE || old?.some((m) => m.id >= oldest);
      const byId = new Map((joins ? (old ?? []) : []).map((m) => [m.id, m]));
      rows.forEach((m) => byId.set(m.id, m));
      return [...byId.values()].sort((a, b) => a.id - b.id);
    });
    setHasOlder((was) => was || rows.length === PAGE);
  }, [fetchPage]);

  const loadOlder = useCallback(
    async (before: number) => {
      const rows = await fetchPage(before);
      if (!rows) return;
      add(rows);
      setHasOlder(rows.length === PAGE);
    },
    [add, fetchPage],
  );

  useEffect(
    () =>
      watchTable<ChatMessage>(chatClient(config), "chat_messages", userId, (row) => add([row]), (isLive) => {
        setLive(isLive);
        void loadLatest();
      }),
    [config, userId, add, loadLatest],
  );
  useFallback(live, loadLatest);

  return { messages, hasOlder, live, error, add, loadOlder };
}

/** Conversations the user may see: their own, or all of them (newest first) for an admin. */
export function useChatUsers(config: ChatConfig, { only, limit = 1, initial }: { only?: string; limit?: number; initial?: ChatUser[] }) {
  const [users, setUsers] = useState<ChatUser[] | null>(initial ?? null);
  const [hasMore, setHasMore] = useState(false);
  const [live, setLive] = useState(false);
  const [error, setError] = useState("");
  const limitRef = useRef(limit);

  const merge = useCallback((rows: ChatUser[]) => {
    setUsers((old) => {
      const byId = new Map((old ?? []).map((u) => [u.user_id, u]));
      rows.forEach((u) => byId.set(u.user_id, { ...byId.get(u.user_id), ...u }));
      const time = (u: ChatUser) => Date.parse(u.last_message_at ?? u.created_at);
      return [...byId.values()].sort((a, b) => time(b) - time(a));
    });
  }, []);

  const load = useCallback(async () => {
    const max = limitRef.current;
    let query = chatClient(config).from("chat_users").select(CHAT_USER_COLUMNS);
    if (only) query = query.eq("user_id", only);
    const { data, error } = await query.order("last_message_at", { ascending: false, nullsFirst: false }).limit(max);
    setError(error ? chatError(error) : "");
    if (error) return;
    merge(data as ChatUser[]);
    setHasMore(!only && data.length === max);
  }, [config, only, merge]);

  useEffect(
    () =>
      watchTable<ChatUser>(chatClient(config), "chat_users", only, (row) => merge([row]), (isLive) => {
        setLive(isLive);
        void load();
      }),
    [config, only, merge, load],
  );
  useEffect(() => {
    if (limitRef.current === limit) return;
    limitRef.current = limit;
    void load();
  }, [limit, load]);
  useFallback(live, load);

  return { users, hasMore, error, merge };
}
