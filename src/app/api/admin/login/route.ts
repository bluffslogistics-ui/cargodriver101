import { NextResponse } from "next/server";
import {
  adminConfigured,
  adminCookieName,
  adminCookieOptions,
  createAdminCookie,
  tokenMatches,
} from "@/lib/admin";

const hits = new Map<string, number[]>();

function limited(key: string): boolean {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((time) => time > now - 60_000);
  recent.push(now);
  hits.set(key, recent);
  return recent.length > 8;
}

export async function POST(request: Request) {
  if (!adminConfigured()) {
    return Response.json({ error: "Admin access is not configured." }, { status: 503 });
  }

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (limited(ip)) {
    return Response.json({ error: "Please wait a moment and try again." }, { status: 429 });
  }

  let token = "";
  try {
    const body = (await request.json()) as { token?: unknown };
    token = typeof body.token === "string" ? body.token : "";
  } catch {
    return Response.json({ error: "Enter the admin token." }, { status: 400 });
  }

  if (!tokenMatches(token)) {
    return Response.json({ error: "That admin token is not valid." }, { status: 401 });
  }

  const response = NextResponse.json({ ok: true });
  response.cookies.set(adminCookieName, await createAdminCookie(), adminCookieOptions());
  return response;
}
