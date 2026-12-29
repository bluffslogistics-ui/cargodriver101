import type { Metadata } from "next";
import { Suspense } from "react";
import { connection } from "next/server";
import { JobDisclaimer } from "@/components/JobDisclaimer";
import { JobPostCheckout } from "@/components/JobPostCheckout";
import { PostJobForm } from "@/components/PostJobForm";
import { fulfillCheckoutSession } from "@/lib/fulfillment";
import { listingIdForSession } from "@/lib/jobs";
import { getStripe } from "@/lib/stripe";

export const metadata: Metadata = {
  title: "Post a job",
  description:
    "Companies can post a 30-day cargo van or courier listing for $10. Listings are reviewed before they appear. The fee is not refundable.",
};

async function PostJobBody({
  searchParams,
}: {
  searchParams: Promise<{ session_id?: string }>;
}) {
  await connection();
  const { session_id: sessionId } = await searchParams;
  const stripe = getStripe();

  let formState: "checkout" | "form" | "used" | "unpaid" = "checkout";
  if (sessionId && /^cs_[A-Za-z0-9_]+$/.test(sessionId) && stripe) {
    const session = await stripe.checkout.sessions.retrieve(sessionId);
    const result = await fulfillCheckoutSession(session);
    if (!result.jobListing || !result.paid) {
      formState = "unpaid";
    } else if (await listingIdForSession(sessionId)) {
      formState = "used";
    } else {
      formState = "form";
    }
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <p className="text-sm font-semibold uppercase tracking-[0.16em] text-orange">Employers</p>
      <h1 className="mt-2 text-5xl font-semibold text-navy">Post a job</h1>
      <p className="mt-4 text-lg leading-8 text-muted">
        A listing costs $10 and stays up for 30 days after approval. The fee is not refundable.
        Paid listings stay pending until they are reviewed.
      </p>
      <div className="mt-6">
        <JobDisclaimer />
      </div>

      {formState === "form" && sessionId ? <PostJobForm sessionId={sessionId} /> : null}
      {formState === "used" ? (
        <p className="mt-6 rounded-2xl border border-line bg-white p-5 text-muted">
          This payment has already been used for a listing. The listing appears on the job board
          only after approval.
        </p>
      ) : null}
      {formState === "unpaid" ? (
        <p className="mt-6 rounded-2xl border border-line bg-white p-5 text-muted">
          This checkout session is not a completed job listing payment.
        </p>
      ) : null}
      {formState === "checkout" ? (
        <div className="mt-6 rounded-2xl border border-line bg-white p-5">
          <h2 className="text-2xl font-semibold text-navy">Pay $10 to open the form</h2>
          <p className="mt-2 text-sm leading-6 text-muted">
            After payment, you can submit the company, title, location, description, and an
            applicant email or apply link. Pay figures are optional and are shown only if you
            provide them.
          </p>
          <div className="mt-4">
            <JobPostCheckout />
          </div>
        </div>
      ) : null}
    </div>
  );
}

export default function PostJobPage({
  searchParams,
}: {
  searchParams: Promise<{ session_id?: string }>;
}) {
  return (
    <Suspense fallback={<div className="mx-auto max-w-3xl px-4 py-12 text-muted">Opening the posting page…</div>}>
      <PostJobBody searchParams={searchParams} />
    </Suspense>
  );
}
