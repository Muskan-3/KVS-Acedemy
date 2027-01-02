"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { chatClient, chatError } from "@/lib/chat/client";
import { useMessages, useTabVisible } from "@/lib/chat/hooks";
import { CHAT_BODY_MAX, type ChatConfig, type ChatMessage } from "@/lib/chat/types";
import { cn } from "@/lib/cn";
import { formatDay, formatTime } from "@/lib/dates";
import { smallButton } from "../admin/smallButton";
import { Icon } from "../ui/Icon";

/** Messages and the text box for one conversation. Used by both the student and the admin. */
export function Thread({
  config,
  userId,
  asAdmin,
  unread,
  closedNote,
}: {
  config: ChatConfig;
  /** The student whose conversation this is. */
  userId: string;
  asAdmin: boolean;
  /** Messages this viewer has not read yet. */
  unread: number;
  /** Shown instead of the text box when the viewer can't send. */
  closedNote?: string;
}) {
  const { messages, hasOlder, live, error, add, loadOlder } = useMessages(config, userId);
  const visible = useTabVisible();
  const [atEnd, setAtEnd] = useState(true);
  const [loadingOlder, setLoadingOlder] = useState(false);
  const scroller = useRef<HTMLDivElement>(null);
  /** Distance from the end to keep when older messages are added above. */
  const keepFromEnd = useRef<number | null>(null);
  const loaded = messages !== null;
  const lastId = messages?.at(-1)?.id;
  const count = messages?.length;

  const scrollToEnd = useCallback(() => {
    const box = scroller.current;
    if (box) box.scrollTop = box.scrollHeight;
  }, []);

  useLayoutEffect(() => {
    const box = scroller.current;
    if (!box || keepFromEnd.current === null) return;
    box.scrollTop = box.scrollHeight - keepFromEnd.current;
    keepFromEnd.current = null;
  }, [count]);

  useLayoutEffect(() => {
    if (atEnd) scrollToEnd();
    // Only new messages should scroll; reaching the end by hand needs no help.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lastId, scrollToEnd]);

  // Keep the newest message in view when a phone keyboard or a notice makes the area smaller.
  useEffect(() => {
    const box = scroller.current;
    if (!box || !atEnd) return;
    const observer = new ResizeObserver(scrollToEnd);
    observer.observe(box);
    return () => observer.disconnect();
  }, [atEnd, scrollToEnd]);

  // Messages count as read only when they are really on screen.
  useEffect(() => {
    if (!loaded || !visible || !atEnd || unread === 0) return;
    const client = chatClient(config);
    void (asAdmin ? client.rpc("chat_admin_mark_read", { p_user: userId }) : client.rpc("chat_mark_read")).then(
      ({ error }) => error && chatError(error),
    );
  }, [config, userId, asAdmin, loaded, visible, atEnd, unread]);

  async function showOlder() {
    const box = scroller.current;
    if (!box || !messages?.length) return;
    setLoadingOlder(true);
    keepFromEnd.current = box.scrollHeight - box.scrollTop;
    await loadOlder(messages[0].id);
    setLoadingOlder(false);
  }

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <div className="relative min-h-0 flex-1">
        <div
          ref={scroller}
          onScroll={(e) => {
            const box = e.currentTarget;
            setAtEnd(box.scrollHeight - box.scrollTop - box.clientHeight < 60);
          }}
          role="log"
          aria-label="Messages"
          tabIndex={0}
          className="h-full overflow-y-auto overscroll-contain px-4 py-4"
        >
          {hasOlder && (
            <div className="mb-4 text-center">
              <button type="button" onClick={showOlder} disabled={loadingOlder} className={smallButton()}>
                {loadingOlder ? "Loading…" : "Show older messages"}
              </button>
            </div>
          )}
          {messages === null && !error && <p className="py-16 text-center text-body">Loading messages…</p>}
          {messages?.length === 0 && (
            <p className="py-16 text-center text-body">
              {asAdmin ? "No messages in this chat yet." : "No messages yet. Write to the academy below."}
            </p>
          )}
          <Bubbles messages={messages ?? []} asAdmin={asAdmin} />
        </div>
        {unread > 0 && !atEnd && (
          <button
            type="button"
            onClick={scrollToEnd}
            className="absolute bottom-3 left-1/2 -translate-x-1/2 cursor-pointer rounded-full bg-maroon-700 px-4 py-2 text-sm font-medium text-white shadow-lg"
          >
            {unread} new {unread === 1 ? "message" : "messages"} ↓
          </button>
        )}
      </div>

      {error ? (
        <p role="alert" className="border-t border-sand-300/70 px-4 py-2 text-sm font-medium text-red-800">
          {error}
        </p>
      ) : (
        loaded && !live && (
          <p role="status" className="border-t border-sand-300/70 px-4 py-2 text-sm text-body">
            Connecting to live updates…
          </p>
        )
      )}
      {closedNote ? (
        <p role="status" className="border-t border-sand-300/70 bg-saffron-500/15 p-4 text-heading">
          {closedNote}
        </p>
      ) : (
        <Composer
          config={config}
          userId={userId}
          asAdmin={asAdmin}
          onSent={(message) => {
            setAtEnd(true);
            add([message]);
            requestAnimationFrame(scrollToEnd);
          }}
        />
      )}
    </div>
  );
}

function Bubbles({ messages, asAdmin }: { messages: ChatMessage[]; asAdmin: boolean }) {
  return (
    <ol className="space-y-2">
      {messages.map((m, i) => {
        const day = formatDay(m.created_at);
        const newDay = i === 0 || formatDay(messages[i - 1].created_at) !== day;
        const mine = m.from_admin === asAdmin;
        const sender = mine ? "You" : asAdmin ? "Student" : "Academy";
        return (
          <li key={m.id}>
            {newDay && <p className="py-3 text-center text-xs font-medium text-body">{day}</p>}
            <div className={cn("flex", mine ? "justify-end" : "justify-start")}>
              <div
                className={cn(
                  "max-w-[80%] rounded-2xl px-4 py-2",
                  mine ? "rounded-br-md bg-jodhpur-700 text-white" : "rounded-bl-md bg-sand-200 text-dusk-900",
                )}
              >
                <span className="sr-only">{sender}: </span>
                <p className="whitespace-pre-wrap [overflow-wrap:anywhere]">{m.body}</p>
                <time dateTime={m.created_at} className={cn("mt-0.5 block text-right text-xs", mine ? "text-white/85" : "text-body")}>
                  {formatTime(m.created_at)}
                </time>
              </div>
            </div>
          </li>
        );
      })}
    </ol>
  );
}

function Composer({
  config,
  userId,
  asAdmin,
  onSent,
}: {
  config: ChatConfig;
  userId: string;
  asAdmin: boolean;
  onSent: (message: ChatMessage) => void;
}) {
  const [text, setText] = useState("");
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const body = text.trim();
  // Counted the way the database counts, so an emoji is one character.
  const length = [...body].length;
  const tooLong = length > CHAT_BODY_MAX;

  async function send() {
    if (!body || tooLong || sending) return;
    setSending(true);
    setError("");
    const client = chatClient(config);
    const { data, error } = await (asAdmin
      ? client.rpc("chat_admin_reply", { p_user: userId, p_body: body })
      : client.rpc("chat_send", { p_body: body }));
    setSending(false);
    if (error) return setError(chatError(error)); // The text stays in the box.
    setText("");
    onSent({ id: data as number, user_id: userId, from_admin: asAdmin, body, created_at: new Date().toISOString() });
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        void send();
      }}
      className="border-t border-sand-300/70 p-3"
    >
      {(error || tooLong) && (
        <p role="alert" className="mb-2 px-1 text-sm font-medium text-red-800">
          {error || `Please shorten this message: ${length} of ${CHAT_BODY_MAX} characters.`}
        </p>
      )}
      <div className="flex items-end gap-2">
        <textarea
          aria-label="Message"
          placeholder="Message…"
          rows={1}
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => {
            // Enter sends with a keyboard; on phones it makes a new line. Ignore Enter while typing Hindi suggestions.
            if (e.key !== "Enter" || e.shiftKey || e.nativeEvent.isComposing) return;
            if (window.matchMedia("(pointer: coarse)").matches) return;
            e.preventDefault();
            void send();
          }}
          className="field-sizing-content max-h-36 min-h-12 min-w-0 flex-1 resize-none rounded-3xl border border-dusk-900/50 bg-white px-4 py-3 text-base text-dusk-900 focus:border-jodhpur-600"
        />
        <button
          type="submit"
          disabled={!body || tooLong || sending}
          className="grid size-12 shrink-0 cursor-pointer place-items-center rounded-full bg-saffron-500 text-dusk-900 hover:bg-saffron-400 disabled:cursor-default disabled:opacity-50"
        >
          <Icon name="arrowRight" />
          <span className="sr-only">{sending ? "Sending" : "Send"}</span>
        </button>
      </div>
    </form>
  );
}
