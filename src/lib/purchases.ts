import type Stripe from "stripe";
import { getProduct, type ProductSlug } from "./products";
import { getStripe } from "./stripe";

export type PaidCoursePurchase = {
  sessionId: string;
  email: string;
  productSlug: ProductSlug;
};

function sessionEmail(session: Stripe.Checkout.Session): string {
  return (session.customer_details?.email ?? session.customer_email ?? "").trim().toLowerCase();
}

export function isPaidCourseSession(session: Stripe.Checkout.Session): boolean {
  return (
    session.status === "complete" &&
    session.payment_status === "paid" &&
    Boolean(getProduct(session.metadata?.product_slug ?? ""))
  );
}

export async function paidCoursePurchasesForEmail(email: string): Promise<PaidCoursePurchase[]> {
  const stripe = getStripe();
  const normalized = email.trim().toLowerCase();
  if (!stripe || normalized === "") return [];

  const found: PaidCoursePurchase[] = [];
  let startingAfter: string | undefined;
  for (let page = 0; page < 10; page += 1) {
    const list = await stripe.checkout.sessions.list({
      limit: 100,
      status: "complete",
      customer_details: { email: normalized },
      ...(startingAfter ? { starting_after: startingAfter } : {}),
    });
    for (const session of list.data) {
      if (!isPaidCourseSession(session)) continue;
      if (sessionEmail(session) !== normalized) continue;
      const product = getProduct(session.metadata?.product_slug ?? "");
      if (!product) continue;
      found.push({ sessionId: session.id, email: normalized, productSlug: product.slug });
    }
    if (!list.has_more || list.data.length === 0) break;
    startingAfter = list.data[list.data.length - 1]?.id;
  }
  return found;
}
