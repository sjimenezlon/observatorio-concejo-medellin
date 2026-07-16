import { createHmac, timingSafeEqual } from "node:crypto";

export const ACCESS_COOKIE = "od_session";
export const ACCESS_TTL_SECONDS = 60 * 60 * 8;

function sign(value: string, secret: string) {
  return createHmac("sha256", secret).update(value).digest("base64url");
}

export function createAccessToken(secret: string, now = Date.now()) {
  const expiresAt = Math.floor(now / 1000) + ACCESS_TTL_SECONDS;
  return `${expiresAt}.${sign(String(expiresAt), secret)}`;
}

export function verifyAccessToken(
  token: string | undefined,
  secret: string | undefined,
  now = Date.now()
) {
  if (!token || !secret) return false;

  const [expiresRaw, signature, extra] = token.split(".");
  if (!expiresRaw || !signature || extra) return false;

  const expiresAt = Number(expiresRaw);
  const nowSeconds = Math.floor(now / 1000);
  if (!Number.isSafeInteger(expiresAt) || expiresAt <= nowSeconds) return false;
  if (expiresAt > nowSeconds + ACCESS_TTL_SECONDS + 60) return false;

  const expected = sign(expiresRaw, secret);
  const receivedBuffer = Buffer.from(signature);
  const expectedBuffer = Buffer.from(expected);

  return (
    receivedBuffer.length === expectedBuffer.length &&
    timingSafeEqual(receivedBuffer, expectedBuffer)
  );
}

export function safeInternalPath(value: string | null | undefined) {
  if (!value || !value.startsWith("/") || value.startsWith("//")) return "/";
  return value;
}
