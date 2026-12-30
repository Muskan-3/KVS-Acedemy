import { NextResponse, type NextRequest } from "next/server";
import { createAuthClient } from "@/lib/supabase/auth";

/**
 * Sends logged-out visitors from /admin to the login page and keeps the session
 * cookie fresh. This is only the first check: every admin page and action also
 * calls requireAdmin() or getAdmin().
 */
export async function proxy(request: NextRequest) {
  let response = NextResponse.next({ request });
  const supabase = createAuthClient({
    getAll: () => request.cookies.getAll(),
    setAll(cookies, headers) {
      cookies.forEach(({ name, value }) => request.cookies.set(name, value));
      response = NextResponse.next({ request });
      cookies.forEach(({ name, value, options }) => response.cookies.set(name, value, options));
      Object.entries(headers).forEach(([name, value]) => response.headers.set(name, value));
    },
  });

  const { data } = await supabase.auth.getClaims();
  if (data || request.nextUrl.pathname === "/admin/login") return response;

  const redirect = NextResponse.redirect(new URL("/admin/login", request.url));
  response.cookies.getAll().forEach((cookie) => redirect.cookies.set(cookie));
  return redirect;
}

export const config = { matcher: ["/admin", "/admin/:path*"] };
