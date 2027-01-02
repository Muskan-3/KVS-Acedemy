"use server";

import { refresh } from "next/cache";
import { redirect } from "next/navigation";
import { normalizeIndianMobile, readValues } from "../forms/validators";
import { createIpLimiter } from "../rateLimit";
import { chatEnv } from "../supabase/chat";
import { emptyChatDetails, validateChatDetails, type ChatDetails } from "./details";
import { createChatSession, getStudent } from "./session";

const tooManySignIns = createIpLimiter({ max: 20, windowMs: 10 * 60_000 });

export async function signInWithGoogle(): Promise<void> {
  const env = chatEnv();
  if (!env) redirect("/chat");
  if (await tooManySignIns()) redirect("/chat?problem=busy");
  const supabase = await createChatSession("student");
  const { data, error } = await supabase.auth.signInWithOAuth({
    provider: "google",
    options: { redirectTo: `${env.siteUrl}/chat/auth/callback`, queryParams: { prompt: "select_account" } },
  });
  if (error) console.error("[chat] Could not start Google sign-in:", error.code ?? "", error.message);
  redirect(data?.url ?? "/chat?problem=signin");
}

export async function signOutOfChat(): Promise<void> {
  if (chatEnv()) await (await createChatSession("student")).auth.signOut({ scope: "local" });
  redirect("/chat");
}

/** Saves the details form. Returns a message if something is wrong; otherwise the page opens the chat. */
export async function saveChatDetails(input: ChatDetails): Promise<{ error?: string }> {
  const student = await getStudent();
  if (!student) return { error: "You are signed out. Reload the page and sign in again." };
  const values = readValues(emptyChatDetails, input);
  if (!values) return { error: "The form data was not valid. Please reload the page and try again." };
  const problem = Object.values(validateChatDetails(values))[0];
  if (problem) return { error: problem };

  const { error } = await (await createChatSession("student")).rpc("chat_register", {
    p_parent_name: values.parentName,
    p_student_name: values.studentName,
    p_age: Number(values.age),
    p_phone: normalizeIndianMobile(values.phone),
    p_consent: values.consent,
  });
  // 23505: already saved, for example from another tab.
  if (error && error.code !== "23505") {
    if (error.message === "admin_account") return { error: "This is an admin account. Use Chats in the admin panel instead." };
    if (error.message === "google_required") return { error: "Please sign in with Google to use the chat." };
    console.error("[chat] Could not save details:", error.code ?? "", error.message);
    return { error: "We couldn't save your details. Please try again in a moment." };
  }
  refresh();
  return {};
}
