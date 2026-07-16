import { NextResponse, type NextRequest } from "next/server";
import { ACCESS_COOKIE } from "@/lib/access";

export async function POST(request: NextRequest) {
  const response = NextResponse.redirect(new URL("/acceso", request.url), 303);
  response.cookies.set(ACCESS_COOKIE, "", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 0,
  });
  response.headers.set("Cache-Control", "no-store");
  return response;
}
