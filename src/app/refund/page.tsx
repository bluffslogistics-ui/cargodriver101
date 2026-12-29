import type { Metadata } from "next";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Refund policy",
  description: "Refund policy for CargoDriver101 digital training products.",
};

export default function RefundPage() {
  return (
    <article className="mx-auto max-w-3xl px-4 py-12">
      <h1 className="text-5xl font-semibold text-navy">Refund policy</h1>
      <div className="mt-6 space-y-4 text-base leading-7 text-muted">
        <p>
          CargoDriver101 products are digital and self-paced. You can request a refund within 7 days
          of purchase by emailing {site.email}.
        </p>
        <p>
          Include the email used at checkout and the product name. If a refund is approved, access to
          that purchase ends.
        </p>
        <p>
          Refund requests made after 7 days, or after a downloadable list has been delivered and the
          course has been substantially used, may be declined.
        </p>
        <p>
          Job listing fees are not refundable. A $10 listing payment covers review and, if approved,
          30 days on the job board.
        </p>
        <p>
          This policy does not limit any rights that cannot be limited under applicable law.
        </p>
      </div>
    </article>
  );
}
