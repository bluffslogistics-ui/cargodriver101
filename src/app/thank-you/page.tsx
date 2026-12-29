import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { AccessClaim } from "@/components/AccessClaim";
import { getProduct } from "@/lib/products";
import { getStripe } from "@/lib/stripe";

export const metadata: Metadata = {
  title: "Thank you",
  robots: { index: false, follow: false },
};

async function ThankYouBody({
  searchParams,
}: {
  searchParams: Promise<{ session_id?: string }>;
}) {
  const { session_id: sessionId } = await searchParams;
  const stripe = getStripe();

  if (!sessionId || !/^cs_[A-Za-z0-9_]+$/.test(sessionId)) {
    return (
      <Status
        title="Thank you"
        copy="If you just paid, open the link from your checkout receipt. You can also use Get back into my course."
      />
    );
  }

  if (!stripe) {
    return (
      <Status
        title="Checkout coming soon"
        copy="Payments are not open yet, so this thank-you page cannot confirm a purchase."
      />
    );
  }

  const session = await stripe.checkout.sessions.retrieve(sessionId);
  if (session.metadata?.product_slug === "job-listing") {
    return (
      <Status
        title="Job listing payment"
        copy="If this payment is complete, open the post-a-job page with the same checkout session to submit the listing for review."
        href={`/post-a-job?session_id=${sessionId}`}
        linkLabel="Continue to the listing form"
      />
    );
  }
  const product = getProduct(session.metadata?.product_slug ?? "");
  const paid = session.payment_status === "paid";

  if (!product) {
    return <Status title="Purchase not found" copy="This checkout session is not tied to a CargoDriver101 course." />;
  }

  if (!paid) {
    return (
      <Status
        title="Payment is processing"
        copy="Your payment is not marked paid yet. Keep this page, or return from My courses after the payment clears."
      />
    );
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <p className="text-sm font-semibold uppercase tracking-[0.16em] text-orange">Thank you</p>
      <h1 className="mt-2 text-5xl font-semibold text-navy">Your purchase is confirmed</h1>
      <p className="mt-4 text-lg leading-8 text-muted">
        {product.name} is ready. This page verifies the checkout session, opens the course, and
        shows a permanent access link you can bookmark.
      </p>
      <AccessClaim sessionId={sessionId} productSlug={product.slug} />
    </div>
  );
}

function Status({
  title,
  copy,
  href = "/access",
  linkLabel = "Go to My courses",
}: {
  title: string;
  copy: string;
  href?: string;
  linkLabel?: string;
}) {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <h1 className="text-5xl font-semibold text-navy">{title}</h1>
      <p className="mt-4 text-lg leading-8 text-muted">{copy}</p>
      <Link href={href} className="mt-6 inline-block font-semibold text-navy">
        {linkLabel}
      </Link>
    </div>
  );
}

export default function ThankYouPage({
  searchParams,
}: {
  searchParams: Promise<{ session_id?: string }>;
}) {
  return (
    <Suspense fallback={<div className="mx-auto max-w-3xl px-4 py-12 text-muted">Confirming your purchase…</div>}>
      <ThankYouBody searchParams={searchParams} />
    </Suspense>
  );
}
