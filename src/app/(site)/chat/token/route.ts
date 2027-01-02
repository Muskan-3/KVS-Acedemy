import { getStudent, tokenResponse } from "@/lib/chat/session";

export async function GET(request: Request) {
  return tokenResponse(request, "student", (await getStudent())?.id);
}
