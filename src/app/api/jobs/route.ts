import { fulfillCheckoutSession } from "@/lib/fulfillment";
import {
  attachListingToPayment,
  getJobPayment,
  insertListing,
  listingIdForSession,
  parseListingInput,
} from "@/lib/jobs";
import { getStripe } from "@/lib/stripe";

const hits = new Map<string, number[]>();

function limited(key: string): boolean {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((time) => time > now - 60_000);
  recent.push(now);
  hits.set(key, recent);
  return recent.length > 8;
}

function validSessionId(value: string): boolean {
  return /^cs_[A-Za-z0-9_]+$/.test(value) && value.length < 200;
}

export async function POST(request: Request) {
  const stripe = getStripe();
  if (!stripe) {
    return Response.json({ error: "Checkout coming soon." }, { status: 503 });
  }

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (limited(ip)) {
    return Response.json({ error: "Please wait a moment and try again." }, { status: 429 });
  }

  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return Response.json({ error: "The listing could not be read." }, { status: 400 });
  }

  const sessionId = typeof body.sessionId === "string" ? body.sessionId.trim() : "";
  if (!validSessionId(sessionId)) {
    return Response.json({ error: "A paid checkout session is required." }, { status: 402 });
  }

  const session = await stripe.checkout.sessions.retrieve(sessionId);
  const result = await fulfillCheckoutSession(session);
  if (!result.jobListing || !result.paid) {
    return Response.json({ error: "Payment is not complete yet." }, { status: 402 });
  }

  const existing = await listingIdForSession(sessionId);
  if (existing) {
    return Response.json({ error: "This payment has already been used for a listing." }, { status: 409 });
  }

  const payment = await getJobPayment(sessionId);
  if (!payment || payment.status !== "paid") {
    return Response.json({ error: "Payment is not complete yet." }, { status: 402 });
  }

  const parsed = parseListingInput(body);
  if ("error" in parsed) {
    return Response.json({ error: parsed.error }, { status: 400 });
  }

  const id = await insertListing(parsed, {
    status: "pending",
    isFree: false,
    isSeed: false,
    stripeSessionId: sessionId,
  });
  await attachListingToPayment(sessionId, id);
  return Response.json({ ok: true, id, status: "pending" });
}
