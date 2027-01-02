export type ChatUser = {
  user_id: string;
  created_at: string;
  parent_name: string;
  student_name: string;
  student_age: number;
  phone: string;
  blocked: boolean;
  last_message_at: string | null;
  unread_by_admin: number;
  unread_by_user: number;
};
export type ChatMessage = { id: number; user_id: string; from_admin: boolean; body: string; created_at: string };

/** What the browser needs to open the chat. `key` is the publishable key, never the secret one. */
export type ChatConfig = { url: string; key: string; tokenPath: string; userId: string };

export const CHAT_USER_COLUMNS =
  "user_id, created_at, parent_name, student_name, student_age, phone, blocked, last_message_at, unread_by_admin, unread_by_user";
export const CHAT_MESSAGE_COLUMNS = "id, user_id, from_admin, body, created_at";

/** Also enforced by the database, in supabase/chat.sql. */
export const CHAT_BODY_MAX = 1000;
