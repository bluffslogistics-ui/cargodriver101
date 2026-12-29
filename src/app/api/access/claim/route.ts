import { NextResponse } from "next/server";
import { accessCookieName, cookieOptions } from "@/lib/access";
import { fulfillCheckoutSession } from "@/lib/fulfillment";
import { getStripe } from "@/lib/stripe";

function validSessionId(value: string): boolean {
  return /^cs_[A-Za-z0-9_]+$/.test(value) && value.length < 200;
}

export async function POST(request: Request) {
  const stripe = getStripe();
  if (!stripe) {
    return Response.json({ error: "Checkout coming soon." }, { status: 503 });
  }

  let sessionId = "";
  try {
    const body = (await request.json()) as { sessionId?: unknown };
    sessionId = typeof body.sessionId === "string" ? body.sessionId.trim() : "";
  } catch {
    return Response.json({ error: "Missing checkout session." }, { status: 400 });
  }

  if (!validSessionId(sessionId)) {
    return Response.json({ error: "That checkout session is not valid." }, { status: 400 });
  }

  const session = await stripe.checkout.sessions.retrieve(sessionId);
  const result = await fulfillCheckoutSession(session);
  if (result.jobListing) {
    return Response.json(
      { error: "That checkout session is for a job listing, not a course." },
      { status: 400 },
    );
  }
  if (!result.paid || !result.token || !result.productSlug) {
    return Response.json(
      { error: "Payment is not complete yet.", paid: false },
      { status: 402 },
    );
  }

  const response = NextResponse.json({
    paid: true,
    productSlug: result.productSlug,
    email: result.email,
  });
  response.cookies.set(accessCookieName, result.token, cookieOptions());
  return response;
}
