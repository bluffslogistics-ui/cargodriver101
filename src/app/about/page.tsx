import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About",
  description:
    "CargoDriver101 is a training company built by the founders of QuickCourier, an Omaha, Nebraska courier company that has run cargo van work since 2016.",
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <p className="text-sm font-semibold uppercase tracking-[0.16em] text-orange">About</p>
      <h1 className="mt-2 text-5xl font-semibold text-navy">Built by a Courier, For Van Drivers</h1>
      <div className="mt-6 space-y-4 text-lg leading-8 text-muted">
        <p>
          CargoDriver101 is a training company for people who want to become cargo van drivers or
          owner-operators. The courses are self-paced. Students start and finish on their own
          schedule.
        </p>
        <p>
          When the QuickCourier founders started, there was no roadmap for pricing loads, finding
          steady van work, insurance, or paperwork. They pieced it together over years of running
          QuickCourier, an Omaha, Nebraska courier company that has operated since 2016 and runs
          cargo van routes.
        </p>
        <p>
          CargoDriver101 is everything they wish they had on day one. The courses cover choosing a
          van, business setup basics, pricing, expense tracking, finding work to pitch, cargo
          handling, customer service, and HIPAA + OSHA bloodborne pathogens training in English and
          Spanish. They are educational materials. They do not guarantee work,
          loads, contracts, or income.
        </p>
      </div>

      <section className="mt-10 rounded-2xl border border-line bg-white p-6">
        <h2 className="text-3xl font-semibold text-navy">Methods from running QuickCourier</h2>
        <p className="mt-3 text-base leading-7 text-muted">
          The pricing methods, startup steps, and paperwork in these courses come from running
          QuickCourier. The company is still an operating courier business in Omaha, Nebraska.
        </p>
        <div className="mt-5 flex flex-col gap-3 sm:flex-row">
          <a
            href="https://www.quickcourier.biz"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-12 items-center justify-center rounded-md bg-orange px-4 text-sm font-semibold text-white no-underline hover:bg-orange-dark"
          >
            Visit QuickCourier.biz
          </a>
          <Link
            href="/courses"
            className="inline-flex min-h-12 items-center justify-center rounded-md border border-navy/15 px-4 text-sm font-semibold text-navy no-underline"
          >
            See the courses
          </Link>
        </div>
      </section>
    </div>
  );
}
