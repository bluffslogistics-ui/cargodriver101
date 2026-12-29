import { createHmac, timingSafeEqual } from "node:crypto";
import { accessSigningKey } from "./access";

function safeEqual(a: string, b: string): boolean {
  const left = Buffer.from(a);
  const right = Buffer.from(b);
  if (left.length !== right.length) return false;
  return timingSafeEqual(left, right);
}

export function validCheckoutSessionId(value: string): boolean {
  return /^cs_[A-Za-z0-9_]+$/.test(value) && value.length < 200;
}

export async function signAccessLink(sessionId: string): Promise<string> {
  const key = await accessSigningKey();
  return createHmac("sha256", key).update(`course-access:${sessionId}`).digest("base64url");
}

export async function accessLinkIsValid(sessionId: string, token: string): Promise<boolean> {
  if (!validCheckoutSessionId(sessionId) || !token) return false;
  const expected = await signAccessLink(sessionId);
  return safeEqual(token, expected);
}

export async function accessPathForSession(sessionId: string): Promise<string> {
  const token = await signAccessLink(sessionId);
  const params = new URLSearchParams({ session_id: sessionId, token });
  return `/access/open?${params.toString()}`;
}

export function absoluteAccessUrl(origin: string, path: string): string {
  return `${origin.replace(/\/$/, "")}${path}`;
}
