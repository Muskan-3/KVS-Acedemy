import { getAdmin } from "@/lib/admin/auth";
import { tokenResponse } from "@/lib/chat/session";
import { chatEnv } from "@/lib/supabase/chat";

export async function GET(request: Request) {
  return tokenResponse(request, "admin", chatEnv() ? (await getAdmin())?.id : undefined);
}
