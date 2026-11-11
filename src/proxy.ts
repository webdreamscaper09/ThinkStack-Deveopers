import { NextResponse, type NextRequest } from "next/server";

const SESSION_COOKIE = "ts_admin_session";

/**
 * First line of defence for the admin area: requests without a session cookie never reach
 * admin pages or admin APIs. This is only a cheap gate. The session itself is validated
 * against the database on every protected API call (requireAdmin) and in the admin layout.
 */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const hasCookie = Boolean(request.cookies.get(SESSION_COOKIE)?.value);

  if (pathname.startsWith("/api/admin")) {
    const isLogin = pathname === "/api/admin/auth/login";
    if (!isLogin && !hasCookie) {
      return NextResponse.json(
        { success: false, error: "Authentication required." },
        { status: 401, headers: { "Cache-Control": "no-store" } }
      );
    }
    return NextResponse.next();
  }

  if (pathname.startsWith("/admin")) {
    const isLoginPage = pathname === "/admin/login";
    if (!isLoginPage && !hasCookie) {
      const url = request.nextUrl.clone();
      url.pathname = "/admin/login";
      url.search = "";
      return NextResponse.redirect(url);
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*", "/api/admin/:path*"],
};
