import { redirect } from "next/navigation";
import { createChatSession } from "@/lib/chat/session";
import { chatEnv } from "@/lib/supabase/chat";

/** Google sends the student back here with a one-time code. */
export async function GET(request: Request) {
  const env = chatEnv();
  if (!env) redirect("/chat");
  const params = new URL(request.url).searchParams;
  const code = params.get("code");
  if (!code) {
    const reason = params.get("error_description") ?? params.get("error") ?? "no code";
    console.error("[chat] Google sign-in was not completed:", reason.slice(0, 200));
    redirect(`${env.siteUrl}/chat?problem=signin`);
  }
  const { error } = await (await createChatSession("student")).auth.exchangeCodeForSession(code);
  if (error) console.error("[chat] Google sign-in failed:", error.code ?? "", error.message);
  redirect(`${env.siteUrl}/chat${error ? "?problem=signin" : ""}`);
}
