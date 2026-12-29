import Link from "next/link";
import { BuyButton } from "@/components/BuyButton";
import { Faq } from "@/components/Faq";
import { ProductCard } from "@/components/ProductCard";
import { products } from "@/lib/products";

export default function HomePage() {
  const hero = products.find((product) => product.hero)!;

  return (
    <>
      <section className="road-grid bg-navy text-white">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-14 md:grid-cols-[1.3fr_0.7fr] md:items-center md:py-20">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-orange">
              Training company · Self-paced
            </p>
            <h1 className="mt-3 max-w-3xl text-5xl font-semibold leading-[0.95] md:text-7xl">
              Train for cargo van work on your own schedule
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-8 text-white/80">
              CargoDriver101 teaches the startup, pricing, and operating basics for people who want to
              become cargo van drivers or owner-operators. Start with the Full System, or choose a
              smaller course.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-start">
              <BuyButton slug={hero.slug} label="Get the Full System · $99" featured />
              <Link
                href="/courses"
                className="inline-flex min-h-12 items-center justify-center rounded-md border border-white/25 px-4 text-sm font-semibold text-white no-underline"
              >
                See all courses
              </Link>
            </div>
          </div>
          <aside className="rounded-2xl border border-white/10 bg-white/5 p-5">
            <p className="display text-3xl font-semibold">Full System</p>
            <p className="mt-2 text-sm leading-6 text-white/75">{hero.summary}</p>
            <ul className="mt-4 space-y-2 text-sm text-white/85">
              {hero.includes.slice(0, 5).map((item) => (
                <li key={item}>• {item}</li>
              ))}
            </ul>
            <p className="mt-4 text-sm text-orange">One-time payment · Certificate of completion</p>
          </aside>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto grid max-w-6xl gap-6 px-4 py-12 md:grid-cols-[1.3fr_0.7fr] md:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-orange">QuickCourier</p>
            <h2 className="mt-2 text-4xl font-semibold text-navy">Founded by the team behind QuickCourier</h2>
            <p className="mt-4 max-w-2xl text-lg leading-8 text-muted">
              CargoDriver101 was created by the founders of QuickCourier, an Omaha, Nebraska courier
              company that runs cargo van routes. The training, pricing methods, and paperwork here
              come from running real cargo van work.
            </p>
          </div>
          <a
            href="https://www.quickcourier.biz"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-12 items-center justify-center rounded-md bg-navy px-4 text-sm font-semibold text-white no-underline hover:bg-navy-mid"
          >
            Visit QuickCourier
          </a>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12">
        <div className="flex flex-col gap-4 rounded-2xl border border-line bg-white p-6 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-orange">Job board</p>
            <h2 className="mt-2 text-3xl font-semibold text-navy">Third-party cargo van and courier openings</h2>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-muted">
              Browse listings from other companies. CargoDriver101 does not hire drivers or guarantee
              work.
            </p>
          </div>
          <Link
            href="/jobs"
            className="inline-flex min-h-12 items-center justify-center rounded-md bg-orange px-4 text-sm font-semibold text-white no-underline hover:bg-orange-dark"
          >
            View openings
          </Link>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-orange">Courses</p>
          <h2 className="mt-2 text-4xl font-semibold text-navy">Four ways to start</h2>
          <p className="mt-3 text-muted">
            Each product is a one-time purchase. Study at your own pace. Each course includes a
            certificate of completion.
          </p>
        </div>
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {products.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-6xl px-4 py-12">
          <h2 className="text-4xl font-semibold text-navy">How it works</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-4">
            {[
              ["1", "Choose a course", "Pick the list, a focused course, or the Full System."],
              ["2", "Pay once", "Checkout is a single payment for the product you choose."],
              ["3", "Study at your pace", "Open the materials and move through the modules when it suits you."],
              ["4", "Finish the course", "Complete the modules and receive a certificate of completion."],
            ].map(([step, title, copy]) => (
              <div key={step} className="rounded-2xl border border-line bg-cream p-5">
                <p className="display text-3xl font-semibold text-orange">{step}</p>
                <h3 className="mt-2 text-2xl font-semibold text-navy">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted">{copy}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12">
        <div className="grid gap-8 md:grid-cols-[0.8fr_1.2fr]">
          <div>
            <h2 className="text-4xl font-semibold text-navy">Questions</h2>
            <p className="mt-3 text-muted">
              Straight answers about pace, certificates of completion, and what the training does not
              promise.
            </p>
          </div>
          <Faq />
        </div>
      </section>
    </>
  );
}
