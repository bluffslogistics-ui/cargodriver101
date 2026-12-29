import type { Metadata } from "next";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms",
  description: "Terms of use for CargoDriver101 training products.",
};

export default function TermsPage() {
  return (
    <article className="mx-auto max-w-3xl px-4 py-12">
      <h1 className="text-5xl font-semibold text-navy">Terms</h1>
      <div className="mt-6 space-y-4 text-base leading-7 text-muted">
        <p>
          These terms apply to the CargoDriver101 website and to the self-paced training products sold
          here. CargoDriver101 is a training company.
        </p>
        <p>
          By buying a product, you receive access to the materials for that product for your own
          study. You may not resell, share, or republish the materials.
        </p>
        <p>
          Each course includes a certificate of completion when you finish that course. A certificate
          of completion confirms that you finished the course. It is not a government license, permit,
          or endorsement.
        </p>
        <p>
          The training is educational. It is not legal, tax, insurance, or safety advice. Rules for
          vehicles, insurance, and business setup vary. Check the requirements that apply to you.
        </p>
        <p>
          {site.disclaimer} Examples in the courses are for learning. Your costs, rates, and results
          will differ.
        </p>
        <p>
          The job board shows third-party listings. CargoDriver101 does not hire drivers or guarantee
          work. Companies may post a listing for $10. A paid listing stays pending until review, then
          runs for 30 days if approved. Job listing fees are not refundable. Each listing must include
          an applicant email or an apply link.
        </p>
        <p>
          We may update course materials. Access is tied to the purchase. Questions: {site.email}.
        </p>
      </div>
    </article>
  );
}
