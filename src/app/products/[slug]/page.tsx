import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BuyButton } from "@/components/BuyButton";
import { getCourse } from "@/lib/content";
import { getProduct, noUpgradeCredit, productFooter, products } from "@/lib/products";

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return { title: "Course" };
  return {
    title: product.name,
    description: product.summary,
    openGraph: {
      title: product.name,
      description: product.summary,
    },
  };
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();
  const course = await getCourse(slug);

  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <p className="text-sm font-semibold uppercase tracking-[0.16em] text-orange">
        {product.hero ? "Hero course" : "Self-paced course"}
      </p>
      <div className="mt-3 grid gap-8 md:grid-cols-[1.2fr_0.8fr]">
        <div>
          <h1 className="text-5xl font-semibold text-navy">{product.name}</h1>
          <p className="mt-4 text-lg leading-8 text-muted">{product.description}</p>
          {product.audience ? <p className="mt-3 text-sm leading-6 text-muted">{product.audience}</p> : null}
          {product.estimatedTime ? (
            <p className="mt-3 text-sm font-semibold text-navy">Estimated completion time: {product.estimatedTime}</p>
          ) : null}

          <h2 className="mt-8 text-3xl font-semibold text-navy">Benefits</h2>
          <ul className="mt-4 space-y-2">
            {product.benefits.map((item) => (
              <li key={item} className="flex gap-3 text-ink">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-orange" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          {course ? (
            <section className="mt-8">
              <h2 className="text-3xl font-semibold text-navy">Curriculum</h2>
              <div className="mt-4 space-y-4">
                {course.modules.map((courseModule, index) => (
                  <div key={courseModule.slug} className="rounded-2xl border border-line bg-white p-4">
                    <h3 className="text-xl font-semibold text-navy">
                      Module {index + 1}: {courseModule.title}
                    </h3>
                    <ul className="mt-2 space-y-1 text-sm text-muted">
                      {courseModule.lessons.map((lesson) => (
                        <li key={lesson.slug}>{lesson.title}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>
          ) : null}

          <h2 className="mt-8 text-3xl font-semibold text-navy">What is included</h2>
          <ul className="mt-4 space-y-2">
            {product.includes.map((item) => (
              <li key={item} className="flex gap-3 text-ink">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-orange" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          {product.note ? <p className="mt-4 text-sm leading-6 text-muted">{product.note}</p> : null}
          {course?.downloads.length ? (
            <p className="mt-3 text-sm leading-6 text-muted">
              Downloads are placeholders until the finished files are added.
            </p>
          ) : null}
          <p className="mt-6 text-sm leading-6 text-muted">{noUpgradeCredit}</p>
          <p className="mt-3 text-sm leading-6 text-muted">
            Lesson files are placeholders until the full lessons are added.
          </p>
          <p className="mt-6 text-sm leading-6 text-muted">{productFooter}</p>
        </div>
        <aside className="h-fit rounded-2xl border border-line bg-white p-6 shadow-sm">
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-orange">One-time payment</p>
          <p className="display mt-2 text-5xl font-semibold text-navy">{product.priceLabel}</p>
          <p className="mt-2 text-sm text-muted">Self-paced · Certificate of completion</p>
          <div className="mt-5">
            <BuyButton
              slug={product.slug}
              label={`Buy ${product.shortName} · ${product.priceLabel}`}
              featured={product.hero}
            />
          </div>
          <Link href="/courses" className="mt-4 inline-block text-sm font-semibold text-navy">
            Compare all courses
          </Link>
        </aside>
      </div>
    </div>
  );
}
