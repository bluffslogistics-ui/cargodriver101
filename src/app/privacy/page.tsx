import type { Metadata } from "next";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy",
  description: "How CargoDriver101 handles purchase and contact information.",
};

export default function PrivacyPage() {
  return (
    <article className="mx-auto max-w-3xl px-4 py-12">
      <h1 className="text-5xl font-semibold text-navy">Privacy</h1>
      <div className="mt-6 space-y-4 text-base leading-7 text-muted">
        <p>
          CargoDriver101 collects the information needed to sell and deliver self-paced training.
        </p>
        <p>
          When checkout is open, payment is handled by Stripe. CargoDriver101 does not store full card
          numbers. Stripe receives the payment details you enter on its checkout page.
        </p>
        <p>
          After a successful payment, we store the checkout session, the product purchased, the amount,
          and the email address provided at checkout. We use that record to give you access to the
          purchase.
        </p>
        <p>
          The site sets a signed access cookie after a verified purchase so you can reopen your
          courses in the same browser. The cookie does not contain card details. Each paid checkout
          also creates a permanent signed access link tied to that Stripe session. If you ask to get
          back into a course, we check paid Stripe checkout sessions for the email you enter and
          send the access link to that address. The link is not shown on the recovery page.
        </p>
        <p>
          If a company posts a job, we store the listing details, the contact email, and the checkout
          session used to pay the listing fee. Public listings show the apply email or apply link the
          company provided.
        </p>
        <p>
          If you email {site.email}, we use that message to answer you. We do not sell personal
          information.
        </p>
        <p>Questions about this policy: {site.email}.</p>
      </div>
    </article>
  );
}
