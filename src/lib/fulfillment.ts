import type Stripe from "stripe";
import { sql } from "./db";
import { getProduct, grantsFor, type ProductSlug } from "./products";
import { createAccessToken, mergeGrants, type AccessSession } from "./access";
import { accessPathForSession } from "./access-links";
import { jobListingPriceCents, recordJobPayment } from "./jobs";

export type FulfillmentResult = {
  paid: boolean;
  productSlug: ProductSlug | null;
  email: string;
  token: string | null;
  accessPath: string | null;
  jobListing: boolean;
};

export function isJobListingSession(session: Stripe.Checkout.Session): boolean {
  return session.metadata?.product_slug === "job-listing";
}

export async function fulfillCheckoutSession(
  session: Stripe.Checkout.Session,
  existing: AccessSession | null = null,
): Promise<FulfillmentResult> {
  const email = session.customer_details?.email ?? session.customer_email ?? "";
  const paid = session.payment_status === "paid" && session.status === "complete";

  if (isJobListingSession(session)) {
    if (paid) {
      await recordJobPayment(session.id, email, session.amount_total ?? jobListingPriceCents);
    }
    return { paid, productSlug: null, email, token: null, accessPath: null, jobListing: true };
  }

  const productSlug = session.metadata?.product_slug ?? "";
  const product = getProduct(productSlug);

  if (!product || !paid) {
    return {
      paid: false,
      productSlug: product?.slug ?? null,
      email,
      token: null,
      accessPath: null,
      jobListing: false,
    };
  }

  await sql(
    `insert into purchases (id, stripe_session_id, email, product_slug, amount_cents, status)
     values ($1, $2, $3, $4, $5, $6)
     on conflict (stripe_session_id) do update
       set email = excluded.email,
           status = excluded.status`,
    [
      session.id,
      session.id,
      email || null,
      product.slug,
      session.amount_total ?? product.priceCents,
      "paid",
    ],
  );

  const grants = mergeGrants(existing?.grants ?? [], grantsFor(product.slug));
  const sessions = [...new Set([...(existing?.sessions ?? []), session.id])];
  const token = await createAccessToken(email, grants, sessions);
  const accessPath = await accessPathForSession(session.id);
  return { paid: true, productSlug: product.slug, email, token, accessPath, jobListing: false };
}
