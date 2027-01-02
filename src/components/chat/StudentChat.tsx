"use client";

import { useEffect } from "react";
import { site } from "@/config/site";
import { useChatUsers, useTabVisible } from "@/lib/chat/hooks";
import type { ChatConfig, ChatUser } from "@/lib/chat/types";
import { Thread } from "./Thread";

export function StudentChat({ config, profile }: { config: ChatConfig; profile: ChatUser }) {
  const { users } = useChatUsers(config, { only: config.userId, initial: [profile] });
  const me = users?.[0] ?? profile;
  const visible = useTabVisible();

  // Shows the unread count in the browser tab while the student is on another one.
  useEffect(() => {
    if (visible || me.unread_by_user === 0) return;
    const title = document.title;
    document.title = `(${me.unread_by_user}) ${title}`;
    return () => {
      document.title = title;
    };
  }, [visible, me.unread_by_user]);

  return (
    <section
      aria-label="Chat with the academy"
      className="flex h-[min(75dvh,44rem)] flex-col overflow-hidden rounded-2xl border border-sand-300/70 bg-white/70 shadow-sm shadow-sand-300/40"
    >
      <header className="border-b border-sand-300/70 bg-sand-100 px-4 py-3">
        <h2 className="font-display text-lg font-semibold text-heading">{site.name}</h2>
        <p className="text-sm text-body">Academy admins can read all chats.</p>
      </header>
      <Thread
        config={config}
        userId={config.userId}
        asAdmin={false}
        unread={me.unread_by_user}
        closedNote={me.blocked ? "The academy has blocked this chat, so you can't send messages." : undefined}
      />
    </section>
  );
}
