import { NextResponse, type NextRequest } from "next/server";
import { ACCESS_COOKIE, verifyAccessToken } from "@/lib/access";

const PUBLIC_PATHS = new Set(["/acceso", "/api/acceso", "/favicon.ico"]);

function withSecurityHeaders(response: NextResponse, isPrivate = true) {
  const isDevelopment = process.env.NODE_ENV !== "production";
  const scriptPolicy = isDevelopment
    ? "script-src 'self' 'unsafe-inline' 'unsafe-eval'"
    : "script-src 'self' 'unsafe-inline'";

  response.headers.set(
    "Content-Security-Policy",
    [
      "default-src 'self'",
      scriptPolicy,
      "style-src 'self' 'unsafe-inline'",
      "img-src 'self' data: blob:",
      "font-src 'self' data:",
      "connect-src 'self' https://*.supabase.co",
      "worker-src 'self' blob:",
      "object-src 'none'",
      "base-uri 'self'",
      "form-action 'self'",
      "frame-ancestors 'none'",
    ].join("; ")
  );
  response.headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
  response.headers.set("X-Content-Type-Options", "nosniff");
  response.headers.set("X-Frame-Options", "DENY");
  response.headers.set(
    "Permissions-Policy",
    "camera=(), microphone=(), geolocation=(), payment=(), usb=()"
  );
  response.headers.set("X-Robots-Tag", "noindex, nofollow, noarchive");
  if (isPrivate) response.headers.set("Cache-Control", "private, no-store");
  return response;
}

export function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;

  if (
    pathname.startsWith("/_next/") ||
    pathname.startsWith("/geojson/") ||
    PUBLIC_PATHS.has(pathname)
  ) {
    return withSecurityHeaders(NextResponse.next(), pathname === "/acceso");
  }

  const secret = process.env.SITE_TOKEN;
  const token = request.cookies.get(ACCESS_COOKIE)?.value;
  const allowUnconfiguredDevelopment =
    process.env.NODE_ENV !== "production" && !process.env.SITE_PASS && !secret;

  if (allowUnconfiguredDevelopment || verifyAccessToken(token, secret)) {
    return withSecurityHeaders(NextResponse.next());
  }

  if (pathname.startsWith("/api/")) {
    return withSecurityHeaders(
      NextResponse.json(
        { error: "Sesión vencida o acceso no autorizado." },
        { status: 401 }
      )
    );
  }

  const loginUrl = request.nextUrl.clone();
  loginUrl.pathname = "/acceso";
  loginUrl.search = "";
  loginUrl.searchParams.set("next", `${pathname}${search}`);
  return withSecurityHeaders(NextResponse.redirect(loginUrl));
}

export const config = {
  matcher: ["/((?!.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico|woff2)$).*)"],
};
