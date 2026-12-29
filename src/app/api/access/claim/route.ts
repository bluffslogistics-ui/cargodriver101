import { NextResponse } from "next/server";
import { accessCookieName, cookieOptions, getAccessSession } from "@/lib/access";
import { validCheckoutSessionId } from "@/lib/access-links";
import { fulfillCheckoutSession } from "@/lib/fulfillment";
import { publicOrigin } from "@/lib/origin";
import { getStripe } from "@/lib/stripe";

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

  if (!validCheckoutSessionId(sessionId)) {
    return Response.json({ error: "That checkout session is not valid." }, { status: 400 });
  }

  const session = await stripe.checkout.sessions.retrieve(sessionId);
  const result = await fulfillCheckoutSession(session, await getAccessSession());
  if (result.jobListing) {
    return Response.json(
      { error: "That checkout session is for a job listing, not a course." },
      { status: 400 },
    );
  }
  if (!result.paid || !result.token || !result.productSlug || !result.accessPath) {
    return Response.json(
      { error: "Payment is not complete yet.", paid: false },
      { status: 402 },
    );
  }

  const origin = publicOrigin(request);
  const response = NextResponse.json({
    paid: true,
    productSlug: result.productSlug,
    email: result.email,
    accessPath: result.accessPath,
    accessUrl: origin ? `${origin}${result.accessPath}` : result.accessPath,
  });
  response.cookies.set(accessCookieName, result.token, cookieOptions());
  return response;
}
