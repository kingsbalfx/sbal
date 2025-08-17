import { NextResponse } from "next/server";

export function middleware(request) {
  const url = request.nextUrl.clone();
  const pathname = url.pathname;

  // Only protect /admin routes (and any under it)
  if (!pathname.startsWith("/admin")) {
    return NextResponse.next();
  }

  const auth = request.headers.get("authorization") || "";
  const ENABLE = process.env.ENABLE_ADMIN_BASIC_AUTH ?? "true";

  if (ENABLE.toLowerCase() === "false") {
    // If disabled, allow through (useful for local dev if you don't want basic auth)
    return NextResponse.next();
  }

  if (!auth.startsWith("Basic ")) {
    return new NextResponse("Authentication required", {
      status: 401,
      headers: { "WWW-Authenticate": 'Basic realm="Admin Area"' },
    });
  }

  try {
    const b64 = auth.split(" ")[1] || "";
    const decoded = Buffer.from(b64, "base64").toString();
    // expected format "user:pass"
    const [user, pass] = decoded.split(":");

    const ADMIN_USER = process.env.ADMIN_USER || "admin";
    const ADMIN_PASS = process.env.ADMIN_PASS || "changeme";

    if (user === ADMIN_USER && pass === ADMIN_PASS) {
      return NextResponse.next();
    } else {
      return new NextResponse("Invalid credentials", {
        status: 401,
        headers: { "WWW-Authenticate": 'Basic realm="Admin Area"' },
      });
    }
  } catch (err) {
    return new NextResponse("Invalid auth", { status: 400 });
  }
}

export const config = {
  matcher: ["/admin/:path*", "/admin"],
};
