import { NextResponse, type NextRequest } from "next/server";
import type { CookieMethodsServer } from "@supabase/ssr";
import { createAuthClient } from "@/lib/supabase/auth";
import { chatEnv, createChatClient } from "@/lib/supabase/chat";

/**
 * Keeps session cookies fresh, and sends logged-out visitors from /admin to the
 * login page. This is only the first check: every admin page and action also
 * calls requireAdmin() or getAdmin(), and the chat is protected by the database.
 */
export async function proxy(request: NextRequest) {
  let response = NextResponse.next({ request });
  const cookies: CookieMethodsServer = {
    getAll: () => request.cookies.getAll(),
    setAll(list, headers) {
      list.forEach(({ name, value }) => request.cookies.set(name, value));
      response = NextResponse.next({ request });
      list.forEach(({ name, value, options }) => response.cookies.set(name, value, options));
      Object.entries(headers).forEach(([name, value]) => response.headers.set(name, value));
    },
  };

  if (!request.nextUrl.pathname.startsWith("/admin")) {
    if (chatEnv()) await createChatClient(cookies, "student").auth.getClaims();
    return response;
  }

  const { data } = await createAuthClient(cookies).auth.getClaims();
  if (data || request.nextUrl.pathname === "/admin/login") return response;

  const redirect = NextResponse.redirect(new URL("/admin/login", request.url));
  response.cookies.getAll().forEach((cookie) => redirect.cookies.set(cookie));
  return redirect;
}

export const config = { matcher: ["/admin", "/admin/:path*", "/chat", "/chat/:path*"] };
