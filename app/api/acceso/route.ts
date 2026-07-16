import { timingSafeEqual } from "node:crypto";
import { NextResponse, type NextRequest } from "next/server";
import {
  ACCESS_COOKIE,
  ACCESS_TTL_SECONDS,
  createAccessToken,
} from "@/lib/access";

export const dynamic = "force-dynamic";

const attempts = new Map<string, { count: number; resetAt: number }>();
const ATTEMPT_WINDOW_MS = 15 * 60 * 1000;
const MAX_ATTEMPTS = 8;

function getAttemptKey(request: NextRequest) {
  return request.headers.get("x-real-ip") ?? request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
}

function checkAttempts(key: string) {
  const now = Date.now();
  const current = attempts.get(key);
  if (!current || current.resetAt <= now) {
    attempts.set(key, { count: 0, resetAt: now + ATTEMPT_WINDOW_MS });
    return { blocked: false, retryAfter: 0 };
  }
  return {
    blocked: current.count >= MAX_ATTEMPTS,
    retryAfter: Math.max(1, Math.ceil((current.resetAt - now) / 1000)),
  };
}

function recordFailedAttempt(key: string) {
  const current = attempts.get(key);
  if (current) current.count += 1;
  if (attempts.size > 5_000) {
    const now = Date.now();
    for (const [attemptKey, value] of attempts) {
      if (value.resetAt <= now) attempts.delete(attemptKey);
    }
  }
}

function sameSecret(received: string, expected: string) {
  const receivedBuffer = Buffer.from(received);
  const expectedBuffer = Buffer.from(expected);
  return (
    receivedBuffer.length === expectedBuffer.length &&
    timingSafeEqual(receivedBuffer, expectedBuffer)
  );
}

export async function POST(request: NextRequest) {
  const attemptKey = getAttemptKey(request);
  const attemptState = checkAttempts(attemptKey);
  if (attemptState.blocked) {
    return NextResponse.json(
      { ok: false, error: "Demasiados intentos. Espera antes de volver a intentar." },
      { status: 429, headers: { "Retry-After": String(attemptState.retryAfter) } }
    );
  }

  const expectedPassword = process.env.SITE_PASS;
  const tokenSecret = process.env.SITE_TOKEN;

  if (!expectedPassword || !tokenSecret) {
    return NextResponse.json(
      { ok: false, error: "El acceso no está configurado. Contacta al responsable." },
      { status: 503 }
    );
  }

  let password = "";
  try {
    const contentLength = Number(request.headers.get("content-length") ?? 0);
    if (contentLength > 2048) throw new Error("payload-too-large");
    const body = (await request.json()) as { password?: unknown };
    password = typeof body.password === "string" ? body.password : "";
  } catch {
    return NextResponse.json(
      { ok: false, error: "Solicitud inválida." },
      { status: 400 }
    );
  }

  if (!password || password.length > 256 || !sameSecret(password, expectedPassword)) {
    recordFailedAttempt(attemptKey);
    return NextResponse.json(
      { ok: false, error: "La clave no es válida." },
      { status: 401 }
    );
  }

  const response = NextResponse.json({ ok: true });
  attempts.delete(attemptKey);
  response.cookies.set(ACCESS_COOKIE, createAccessToken(tokenSecret), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: ACCESS_TTL_SECONDS,
  });
  response.headers.set("Cache-Control", "no-store");
  return response;
}
