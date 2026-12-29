import { jobListingPriceCents } from "@/lib/jobs";
import { getProduct } from "@/lib/products";
import { publicOrigin } from "@/lib/origin";
import { checkoutConfigured, getStripe, randomLetters } from "@/lib/stripe";

const hits = new Map<string, number[]>();

function limited(key: string): boolean {
  const now = Date.now();
  const windowStart = now - 60_000;
  const recent = (hits.get(key) ?? []).filter((time) => time > windowStart);
  recent.push(now);
  hits.set(key, recent);
  return recent.length > 12;
}

export async function POST(request: Request) {
  let previewSlug = "";
  try {
    const preview = (await request.clone().json()) as { slug?: unknown };
    previewSlug = typeof preview.slug === "string" ? preview.slug : "";
  } catch {
    previewSlug = "";
  }
  if (getProduct(previewSlug)?.lessonsReady === false) {
    return Response.json(
      { error: "The finished lessons for this course are not posted yet." },
      { status: 409 },
    );
  }

  if (!checkoutConfigured()) {
    return Response.json({ error: "Checkout coming soon." }, { status: 503 });
  }

  const origin = publicOrigin(request);
  if (!origin) {
    return Response.json({ error: "Checkout could not start from this page." }, { status: 400 });
  }

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (limited(ip)) {
    return Response.json({ error: "Please wait a moment and try again." }, { status: 429 });
  }

  let slug = "";
  try {
    const body = (await request.json()) as { slug?: unknown };
    slug = typeof body.slug === "string" ? body.slug : "";
  } catch {
    return Response.json({ error: "Choose a course to buy." }, { status: 400 });
  }

  const jobListing = slug === "job-listing";
  const product = jobListing ? null : getProduct(slug);
  if (!jobListing && !product) {
    return Response.json({ error: "That course is not available." }, { status: 400 });
  }
  if (product?.lessonsReady === false) {
    return Response.json(
      { error: "The finished lessons for this course are not posted yet." },
      { status: 409 },
    );
  }

  const stripe = getStripe();
  if (!stripe) {
    return Response.json({ error: "Checkout coming soon." }, { status: 503 });
  }

  const session = await stripe.checkout.sessions.create({
    mode: "payment",
    success_url: jobListing
      ? `${origin}/post-a-job?session_id={CHECKOUT_SESSION_ID}`
      : `${origin}/thank-you?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: jobListing ? `${origin}/post-a-job` : `${origin}/products/${product!.slug}`,
    customer_creation: "always",
    billing_address_collection: "auto",
    line_items: [
      {
        quantity: 1,
        price_data: {
          currency: "usd",
          unit_amount: jobListing ? jobListingPriceCents : product!.priceCents,
          product_data: {
            name: jobListing ? "CargoDriver101 job listing, 30 days" : product!.name,
            description: jobListing
              ? "One 30-day job board listing. The fee is not refundable. Listings are reviewed before they appear."
              : product!.summary,
          },
        },
      },
    ],
    metadata: {
      product_slug: jobListing ? "job-listing" : product!.slug,
    },
    integration_identifier: `cargodriver101-checkout-${randomLetters(8)}`,
  });

  if (!session.url) {
    return Response.json({ error: "Checkout could not start." }, { status: 502 });
  }

  return Response.json({ url: session.url });
}
