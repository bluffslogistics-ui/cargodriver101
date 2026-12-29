import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { BuyButton } from "@/components/BuyButton";
import { DocumentLang } from "@/components/DocumentLang";
import { LanguageToggle } from "@/components/LanguageToggle";
import { getCourse } from "@/lib/content";
import {
  getProduct,
  noUpgradeCredit,
  parseCourseLanguage,
  productFooter,
  products,
} from "@/lib/products";

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ lang?: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const { lang: langParam } = await searchParams;
  const product = getProduct(slug);
  if (!product) return { title: "Course" };
  const spanish = Boolean(product.languages && parseCourseLanguage(langParam) === "es");
  const title = spanish
    ? "Capacitación HIPAA + OSHA sobre patógenos transmitidos por la sangre"
    : product.name;
  const description = spanish
    ? "Capacitación a su propio ritmo de HIPAA y OSHA sobre patógenos transmitidos por la sangre, en español."
    : product.summary;
  return {
    title,
    description,
    openGraph: {
      title,
      description,
    },
  };
}

async function ProductBody({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ lang?: string }>;
}) {
  const { slug } = await params;
  const { lang: langParam } = await searchParams;
  const lang = parseCourseLanguage(langParam);
  const product = getProduct(slug);
  if (!product) notFound();
  const course = await getCourse(slug, lang);
  const spanish = Boolean(product.languages && lang === "es");
  const benefits = spanish
    ? [
        "Una compra de $39 incluye las versiones en inglés y en español",
        "Elija inglés o español al abrir el curso",
        "A su propio ritmo: empiece y termine cuando quiera",
        "Incluido en el Full System de $99 en ambos idiomas",
      ]
    : product.benefits;
  const includes = spanish
    ? [
        "Versión del curso en inglés, con lecciones, evaluaciones y descargas en PDF",
        "Versión del curso en español, con lecciones, evaluaciones y descargas en PDF",
        "Elección de idioma al abrir el curso",
      ]
    : product.includes;
  const note = product.note;
  const audience = spanish
    ? "Conductores y propietarios-operadores que quieren capacitación a su propio ritmo de HIPAA y OSHA sobre patógenos transmitidos por la sangre, en inglés o en español."
    : product.audience;

  return (
    <div className="mx-auto max-w-6xl px-4 py-12" lang={spanish ? "es" : "en"}>
      <DocumentLang lang={spanish ? "es" : "en"} />
      <p className="text-sm font-semibold uppercase tracking-[0.16em] text-orange">
        {product.hero ? "Hero course" : spanish ? "Curso a su propio ritmo" : "Self-paced course"}
      </p>
      <div className="mt-3 grid gap-8 md:grid-cols-[1.2fr_0.8fr]">
        <div>
          <h1 className="text-5xl font-semibold text-navy">
            {product.languages && course ? course.title : product.name}
          </h1>
          {product.languages ? <LanguageToggle basePath={`/products/${product.slug}`} lang={lang} /> : null}
          <p className="mt-4 text-lg leading-8 text-muted">
            {product.languages && course ? course.summary : product.description}
          </p>
          {product.lessonsReady === false ? (
            <p className="mt-4 rounded-2xl border border-orange/30 bg-white p-4 text-sm leading-6 text-navy">
              {lang === "es"
                ? "PLACEHOLDER. Las lecciones terminadas aún no están publicadas. Esta página no es la capacitación terminada."
                : "PLACEHOLDER. The finished lessons are not posted yet. This listing is not the finished training."}
            </p>
          ) : null}
          {audience ? <p className="mt-3 text-sm leading-6 text-muted">{audience}</p> : null}
          {product.estimatedTime ? (
            <p className="mt-3 text-sm font-semibold text-navy">
              {spanish ? "Tiempo estimado: unas 2 horas" : `Estimated completion time: ${product.estimatedTime}`}
            </p>
          ) : null}

          <h2 className="mt-8 text-3xl font-semibold text-navy">{spanish ? "Beneficios" : "Benefits"}</h2>
          <ul className="mt-4 space-y-2">
            {benefits.map((item) => (
              <li key={item} className="flex gap-3 text-ink">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-orange" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          {course ? (
            <section className="mt-8">
              <h2 className="text-3xl font-semibold text-navy">{spanish ? "Contenido" : "Curriculum"}</h2>
              <div className="mt-4 space-y-4">
                {course.modules.map((courseModule, index) => (
                  <div key={courseModule.slug} className="rounded-2xl border border-line bg-white p-4">
                    <h3 className="text-xl font-semibold text-navy">
                      {spanish ? "Módulo" : "Module"} {index + 1}: {courseModule.title}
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

          <h2 className="mt-8 text-3xl font-semibold text-navy">
            {spanish ? "Qué incluye" : "What is included"}
          </h2>
          <ul className="mt-4 space-y-2">
            {includes.map((item) => (
              <li key={item} className="flex gap-3 text-ink">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-orange" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          {note ? <p className="mt-4 text-sm leading-6 text-muted">{note}</p> : null}
          <p className="mt-6 text-sm leading-6 text-muted">
            {spanish
              ? "Cada producto se vende por separado. Comprar un producto de menor precio no genera un crédito para un producto de mayor precio."
              : noUpgradeCredit}
          </p>
          <p className="mt-6 text-sm leading-6 text-muted">
            {spanish
              ? "CargoDriver101 es una empresa de capacitación. Los cursos son educativos y a su propio ritmo. CargoDriver101 solo ofrece educación y no proporciona trabajos, cargas ni contratos."
              : productFooter}
          </p>
        </div>
        <aside className="h-fit rounded-2xl border border-line bg-white p-6 shadow-sm">
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-orange">
            {spanish ? "Pago único" : "One-time payment"}
          </p>
          <p className="display mt-2 text-5xl font-semibold text-navy">{product.priceLabel}</p>
          <p className="mt-2 text-sm text-muted">
            {spanish
              ? "A su propio ritmo · Empiece y termine cuando quiera"
              : "Self-paced · Start and finish at your own pace"}
          </p>
          <div className="mt-5">
            {product.lessonsReady === false ? (
              <p className="text-sm leading-6 text-muted">
                {spanish
                  ? "El pago de este curso permanece cerrado hasta que se publiquen las lecciones terminadas en inglés y en español."
                  : "Checkout for this course stays closed until the finished English and Spanish lessons are posted."}
              </p>
            ) : (
              <BuyButton
                slug={product.slug}
                label={
                  spanish
                    ? `Comprar · ${product.priceLabel}`
                    : `Buy ${product.shortName} · ${product.priceLabel}`
                }
                featured={product.hero}
                lang={spanish ? "es" : "en"}
              />
            )}
          </div>
          <Link href="/courses" className="mt-4 inline-block text-sm font-semibold text-navy">
            {spanish ? "Comparar todos los cursos" : "Compare all courses"}
          </Link>
        </aside>
      </div>
    </div>
  );
}

export default function ProductPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ lang?: string }>;
}) {
  return (
    <Suspense fallback={<div className="mx-auto max-w-6xl px-4 py-12 text-muted">Opening course…</div>}>
      <ProductBody params={params} searchParams={searchParams} />
    </Suspense>
  );
}
