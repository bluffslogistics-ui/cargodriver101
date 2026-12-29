import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import { sql } from "./db";

const COOKIE = "cd101_admin";

function adminToken(): string {
  return process.env.CARGODRIVER101_ADMIN_TOKEN?.trim() ?? "";
}

export function adminConfigured(): boolean {
  return adminToken() !== "";
}

async function signingKey(): Promise<string> {
  const rows = await sql<{ value: string }>(
    "select value from app_secrets where name = $1",
    ["access_signing_key"],
  );
  if (rows[0]?.value) return rows[0].value;
  const { randomBytes } = await import("node:crypto");
  const value = randomBytes(32).toString("hex");
  await sql(
    "insert into app_secrets (name, value) values ($1, $2) on conflict (name) do nothing",
    ["access_signing_key", value],
  );
  const stored = await sql<{ value: string }>(
    "select value from app_secrets where name = $1",
    ["access_signing_key"],
  );
  return stored[0]?.value ?? value;
}

function safeEqual(a: string, b: string): boolean {
  const left = Buffer.from(a);
  const right = Buffer.from(b);
  if (left.length !== right.length) return false;
  return timingSafeEqual(left, right);
}

export function tokenMatches(candidate: string): boolean {
  const expected = adminToken();
  if (!expected || !candidate) return false;
  return safeEqual(candidate, expected);
}

export async function createAdminCookie(): Promise<string> {
  const key = await signingKey();
  const body = Buffer.from(JSON.stringify({ role: "admin", exp: Math.floor(Date.now() / 1000) + 60 * 60 * 12 })).toString("base64url");
  const signature = createHmac("sha256", key).update(body).digest("base64url");
  return `${body}.${signature}`;
}

export async function adminCookieValid(value: string | undefined): Promise<boolean> {
  if (!value || !adminConfigured()) return false;
  const [body, signature] = value.split(".");
  if (!body || !signature) return false;
  const key = await signingKey();
  const expected = createHmac("sha256", key).update(body).digest("base64url");
  if (!safeEqual(signature, expected)) return false;
  try {
    const payload = JSON.parse(Buffer.from(body, "base64url").toString("utf8")) as { role?: string; exp?: number };
    return payload.role === "admin" && typeof payload.exp === "number" && payload.exp > Math.floor(Date.now() / 1000);
  } catch {
    return false;
  }
}

export async function requestIsAdmin(): Promise<boolean> {
  const store = await cookies();
  return adminCookieValid(store.get(COOKIE)?.value);
}

export const adminCookieName = COOKIE;

export function adminCookieOptions() {
  return {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax" as const,
    path: "/",
    maxAge: 60 * 60 * 12,
  };
}
