"use client";

import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { chatClient, chatError } from "@/lib/chat/client";
import { useChatUsers } from "@/lib/chat/hooks";
import { CHAT_USER_COLUMNS, type ChatConfig, type ChatUser } from "@/lib/chat/types";
import { cn } from "@/lib/cn";
import { formatDateTime } from "@/lib/dates";
import { smallButton } from "../admin/smallButton";
import { Thread } from "./Thread";

const STEP = 50;
const UUID = /^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i;

/** Changes ?user= without reloading, so the browser's Back button closes a chat. */
const openChat = (id: string | null) => window.history.pushState(null, "", id ? `?user=${id}` : window.location.pathname);

export function AdminChats({ config }: { config: ChatConfig }) {
  const param = useSearchParams().get("user");
  const selectedId = param && UUID.test(param) ? param : null;
  const [limit, setLimit] = useState(STEP);
  const { users, hasMore, error, merge } = useChatUsers(config, { limit });
  const selected = users?.find((u) => u.user_id === selectedId);
  const missing = users !== null && selectedId !== null && !selected;

  // A link can point to a chat that is further down than the loaded part of the list.
  useEffect(() => {
    if (!missing) return;
    void chatClient(config)
      .from("chat_users")
      .select(CHAT_USER_COLUMNS)
      .eq("user_id", selectedId)
      .then(({ data }) => data && merge(data as ChatUser[]));
  }, [config, missing, selectedId, merge]);

  if (!users) {
    return (
      <p role={error ? "alert" : "status"} className="py-16 text-center text-body">
        {error || "Loading chats…"}
      </p>
    );
  }

  return (
    <div className="flex h-[max(30rem,calc(100dvh-20rem))] overflow-hidden rounded-2xl border border-sand-300/70 bg-white/70 shadow-sm shadow-sand-300/40">
      <div className={cn("w-full overflow-y-auto border-sand-300/70 md:block md:w-80 md:shrink-0 md:border-r", selectedId && "hidden")}>
        {error && (
          <p role="alert" className="p-4 text-sm font-medium text-red-800">
            {error}
          </p>
        )}
        {users.length === 0 && <p className="p-8 text-center text-body">No chats yet.</p>}
        <ul aria-label="Chats" className="divide-y divide-sand-300/70">
          {users.map((u) => (
            <li key={u.user_id}>
              <button
                type="button"
                onClick={() => openChat(u.user_id)}
                aria-current={u.user_id === selectedId ? "true" : undefined}
                className={cn(
                  "flex w-full cursor-pointer items-center gap-3 px-4 py-3 text-left -outline-offset-4!",
                  u.user_id === selectedId ? "bg-sand-200" : "hover:bg-sand-100",
                )}
              >
                <span className="min-w-0 flex-1">
                  <span className={cn("block truncate text-heading", u.unread_by_admin > 0 ? "font-bold" : "font-medium")}>
                    {u.student_name}
                  </span>
                  <span className="block truncate text-sm text-body">Parent: {u.parent_name}</span>
                  <span className="block text-xs text-body">
                    {u.last_message_at ? formatDateTime(u.last_message_at) : "No messages yet"}
                    {u.blocked && " · Blocked"}
                  </span>
                </span>
                {u.unread_by_admin > 0 && (
                  <span className="shrink-0 rounded-full bg-maroon-700 px-2.5 py-1 text-xs font-semibold text-white">
                    {u.unread_by_admin}
                    <span className="sr-only"> unread</span>
                  </span>
                )}
              </button>
            </li>
          ))}
        </ul>
        {hasMore && (
          <div className="p-4 text-center">
            <button type="button" onClick={() => setLimit((n) => n + STEP)} className={smallButton()}>
              Show more chats
            </button>
          </div>
        )}
      </div>

      <div className={cn("min-w-0 flex-1 flex-col md:flex", selectedId ? "flex" : "hidden")}>
        {selected ? (
          <>
            <ChatHeader key={selected.user_id} config={config} user={selected} onChange={merge} />
            <Thread key={`thread-${selected.user_id}`} config={config} userId={selected.user_id} asAdmin unread={selected.unread_by_admin} />
          </>
        ) : (
          <div className="m-auto p-8 text-center text-body">
            <p>{selectedId ? "This chat can't be found." : "Choose a chat to read it."}</p>
            {selectedId && (
              <button type="button" onClick={() => openChat(null)} className={cn(smallButton(), "mt-4 md:hidden")}>
                Back to chats
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

function ChatHeader({ config, user, onChange }: { config: ChatConfig; user: ChatUser; onChange: (rows: ChatUser[]) => void }) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function toggleBlock() {
    const blocked = !user.blocked;
    if (blocked && !window.confirm(`Block ${user.student_name}? They can still read this chat but can't send messages.`)) return;
    setBusy(true);
    const { error } = await chatClient(config).rpc("chat_admin_set_blocked", { p_user: user.user_id, p_blocked: blocked });
    setBusy(false);
    setError(error ? chatError(error) : "");
    if (!error) onChange([{ ...user, blocked }]);
  }

  return (
    <header className="flex flex-wrap items-center gap-x-3 gap-y-2 border-b border-sand-300/70 bg-sand-100 px-4 py-3">
      <button type="button" onClick={() => openChat(null)} className={cn(smallButton(), "md:hidden")}>
        ← Chats
      </button>
      <div className="min-w-0 flex-1">
        <h2 className="font-display text-lg font-semibold text-heading [overflow-wrap:anywhere]">
          {user.student_name}, {user.student_age}
        </h2>
        <p className="text-sm text-body [overflow-wrap:anywhere]">
          Parent: {user.parent_name} ·{" "}
          <a href={`tel:+91${user.phone}`} className="text-accent underline">
            {user.phone}
          </a>
          {user.blocked && " · Blocked"}
        </p>
      </div>
      <button type="button" onClick={toggleBlock} disabled={busy} className={smallButton(user.blocked ? "plain" : "danger")}>
        {user.blocked ? "Unblock" : "Block"}
        <span className="sr-only"> {user.student_name}</span>
      </button>
      {error && (
        <p role="alert" className="w-full text-sm font-medium text-red-800">
          {error}
        </p>
      )}
    </header>
  );
}
