import { NextResponse } from "next/server";
import { accessCookieName, cookieOptions, getAccessSession } from "@/lib/access";
import { accessLinkIsValid, validCheckoutSessionId } from "@/lib/access-links";
import { fulfillCheckoutSession } from "@/lib/fulfillment";
import { getStripe } from "@/lib/stripe";

export async function GET(request: Request) {
  const url = new URL(request.url);
  const sessionId = url.searchParams.get("session_id")?.trim() ?? "";
  const token = url.searchParams.get("token")?.trim() ?? "";

  if (!validCheckoutSessionId(sessionId) || !(await accessLinkIsValid(sessionId, token))) {
    return NextResponse.redirect(new URL("/get-back-into-my-course", url.origin));
  }

  const stripe = getStripe();
  if (!stripe) {
    return NextResponse.redirect(new URL("/get-back-into-my-course", url.origin));
  }

  const session = await stripe.checkout.sessions.retrieve(sessionId);
  const result = await fulfillCheckoutSession(session, await getAccessSession());
  if (!result.paid || !result.token || !result.productSlug) {
    return NextResponse.redirect(new URL("/get-back-into-my-course", url.origin));
  }

  const response = NextResponse.redirect(new URL(`/learn/${result.productSlug}`, url.origin));
  response.cookies.set(accessCookieName, result.token, cookieOptions());
  return response;
}
