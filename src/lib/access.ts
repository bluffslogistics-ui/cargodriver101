import { createHmac, randomBytes, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import { connection } from "next/server";
import { sql } from "./db";
import { grantsFor, type ProductSlug } from "./products";

const COOKIE = "cd101_access";
const MAX_AGE_SECONDS = 60 * 60 * 24 * 180;

export type AccessSession = {
  v: 1;
  email: string;
  grants: ProductSlug[];
  exp: number;
  sessions?: string[];
};

export async function accessSigningKey(): Promise<string> {
  return signingKey();
}

async function signingKey(): Promise<string> {
  const existing = await sql<{ value: string }>(
    "select value from app_secrets where name = $1",
    ["access_signing_key"],
  );
  if (existing[0]?.value) return existing[0].value;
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

function encode(payload: AccessSession): string {
  return Buffer.from(JSON.stringify(payload), "utf8").toString("base64url");
}

function sign(body: string, key: string): string {
  return createHmac("sha256", key).update(body).digest("base64url");
}

function safeEqual(a: string, b: string): boolean {
  const left = Buffer.from(a);
  const right = Buffer.from(b);
  if (left.length !== right.length) return false;
  return timingSafeEqual(left, right);
}

export async function createAccessToken(
  email: string,
  grants: ProductSlug[],
  sessions: string[] = [],
): Promise<string> {
  const payload: AccessSession = {
    v: 1,
    email,
    grants: [...new Set(grants)],
    exp: Math.floor(Date.now() / 1000) + MAX_AGE_SECONDS,
    sessions: [...new Set(sessions.filter(Boolean))],
  };
  const body = encode(payload);
  const key = await signingKey();
  return `${body}.${sign(body, key)}`;
}

export async function readAccessToken(token: string | undefined): Promise<AccessSession | null> {
  if (!token) return null;
  const [body, signature] = token.split(".");
  if (!body || !signature) return null;
  const key = await signingKey();
  if (!safeEqual(signature, sign(body, key))) return null;
  try {
    const payload = JSON.parse(Buffer.from(body, "base64url").toString("utf8")) as AccessSession;
    if (payload.v !== 1 || !Array.isArray(payload.grants) || payload.exp < Math.floor(Date.now() / 1000)) {
      return null;
    }
    return payload;
  } catch {
    return null;
  }
}

export async function getAccessSession(): Promise<AccessSession | null> {
  await connection();
  const store = await cookies();
  return readAccessToken(store.get(COOKIE)?.value);
}

export function cookieOptions() {
  return {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax" as const,
    path: "/",
    maxAge: MAX_AGE_SECONDS,
  };
}

export const accessCookieName = COOKIE;

export function sessionHasAccess(session: AccessSession | null, slug: ProductSlug): boolean {
  return Boolean(session?.grants.includes(slug));
}

export async function grantsForEmail(email: string): Promise<ProductSlug[]> {
  if (!email) return [];
  const rows = await sql<{ product_slug: ProductSlug }>(
    "select product_slug from purchases where email = $1 and status = $2",
    [email, "paid"],
  );
  const grants = new Set<ProductSlug>();
  for (const row of rows) {
    for (const grant of grantsFor(row.product_slug)) grants.add(grant);
  }
  return [...grants];
}

export async function sessionsForEmail(email: string): Promise<string[]> {
  if (!email) return [];
  const rows = await sql<{ stripe_session_id: string }>(
    "select stripe_session_id from purchases where email = $1 and status = $2",
    [email, "paid"],
  );
  return rows.map((row) => row.stripe_session_id);
}

export function mergeGrants(current: ProductSlug[], extra: ProductSlug[]): ProductSlug[] {
  return [...new Set([...current, ...extra])];
}
