import type { Metadata } from "next";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Accessibility",
  description:
    "CargoDriver101 accessibility statement. Contact info@cargodriver101.com about barriers on this site.",
};

export default function AccessibilityPage() {
  return (
    <article className="mx-auto max-w-3xl px-4 py-12">
      <p className="text-sm font-semibold uppercase tracking-[0.16em] text-orange">Accessibility</p>
      <h1 className="mt-2 text-5xl font-semibold text-navy">Accessibility statement</h1>
      <div className="mt-6 space-y-4 text-base leading-7 text-muted">
        <p>
          CargoDriver101 aims to make this training site usable with a keyboard, a screen reader, and
          text enlarged to 200 percent. The target is WCAG 2.1 Level AA.
        </p>
        <p>
          Pages use landmarks, a skip link, labeled form fields, and visible focus. Course lessons
          are available as HTML pages. Some downloadable PDFs are not fully tagged. The matching HTML
          lesson or course page is the accessible version of that material.
        </p>
        <p>
          This statement describes the current site. It does not claim that every page works with
          every assistive technology.
        </p>
        <h2 className="text-3xl font-semibold text-navy">Report a barrier</h2>
        <p>
          If you cannot use a page, form, lesson, or download, email{" "}
          <a className="font-semibold text-navy" href={`mailto:${site.email}`}>
            {site.email}
          </a>
          . Include the page address and what happened. We will reply and, where we can, provide the
          information in another form.
        </p>
      </div>
    </article>
  );
}
