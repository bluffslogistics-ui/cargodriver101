import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { getAccessSession, sessionHasAccess } from "@/lib/access";
import { getCourse } from "@/lib/content";
import { DocumentLang } from "@/components/DocumentLang";
import { getProduct, parseCourseLanguage, type ProductSlug } from "@/lib/products";

export const metadata: Metadata = {
  title: "Course complete",
  robots: { index: false, follow: false },
};

async function CompleteBody({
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
  const course = await getCourse(slug, product?.languages ? lang : "en");
  if (!product || !course) notFound();

  const session = await getAccessSession();
  if (!sessionHasAccess(session, product.slug as ProductSlug)) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-12">
        <h1 className="text-4xl font-semibold text-navy">This course is locked</h1>
        <Link href="/get-back-into-my-course" className="mt-4 inline-block font-semibold text-navy">
          Get back into my course
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-12" lang={product.languages ? lang : "en"}>
      <DocumentLang lang={product.languages ? lang : "en"} />
      <p className="text-sm font-semibold uppercase tracking-[0.16em] text-orange">
        {lang === "es" && product.languages ? "Curso terminado" : "Course complete"}
      </p>
      <h1 className="mt-2 text-5xl font-semibold text-navy">
        {lang === "es" && product.languages ? `Terminó ${course.title}` : `You finished ${course.title}`}
      </h1>
      <p className="mt-4 text-lg leading-8 text-muted">
        {lang === "es" && product.languages
          ? "Completó este curso a su propio ritmo. Puede volver a revisar cualquier lección cuando quiera. CargoDriver101 es una empresa de capacitación y no proporciona trabajos, cargas ni contratos."
          : "You completed this self-paced course. You can review any lesson again whenever it suits you. CargoDriver101 is a training company and does not provide jobs, loads, or contracts."}
      </p>
      <Link
        href={`/learn/${course.slug}${product.languages ? `?lang=${lang}` : ""}`}
        className="mt-6 inline-block font-semibold text-navy"
      >
        {lang === "es" && product.languages ? "Volver al curso" : "Back to course"}
      </Link>
    </div>
  );
}

export default function CompletePage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ lang?: string }>;
}) {
  return (
    <Suspense fallback={<div className="mx-auto max-w-3xl px-4 py-12 text-muted">Opening course…</div>}>
      <CompleteBody params={params} searchParams={searchParams} />
    </Suspense>
  );
}
