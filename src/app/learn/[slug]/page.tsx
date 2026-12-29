import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { DocumentLang } from "@/components/DocumentLang";
import { LanguageToggle } from "@/components/LanguageToggle";
import { PermanentAccessLinks } from "@/components/PermanentAccessLinks";
import { getAccessSession, sessionHasAccess } from "@/lib/access";
import { getCourse } from "@/lib/content";
import { courseHref, getProduct, parseCourseLanguage, type ProductSlug } from "@/lib/products";

export const metadata: Metadata = {
  title: "Course",
  robots: { index: false, follow: false },
};

async function LearnBody({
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
  const course = await getCourse(slug, lang);
  if (!product || !course) notFound();

  const session = await getAccessSession();
  if (!sessionHasAccess(session, product.slug as ProductSlug)) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-12">
        <h1 className="text-4xl font-semibold text-navy">This course is locked</h1>
        <p className="mt-4 text-muted">
          Buy {product.name}, or use Get back into my course if you already paid.
        </p>
        <div className="mt-6 flex gap-4">
          <Link href={`/products/${product.slug}`} className="font-semibold text-navy">
            View course
          </Link>
          <Link href="/get-back-into-my-course" className="font-semibold text-navy">
            Get back into my course
          </Link>
        </div>
      </div>
    );
  }

  const langQuery = product.languages ? `?lang=${lang}` : "";

  return (
    <div className="mx-auto max-w-3xl px-4 py-12" lang={product.languages ? lang : "en"}>
      <DocumentLang lang={product.languages ? lang : "en"} />
      <p className="text-sm font-semibold uppercase tracking-[0.16em] text-orange">Your course</p>
      <h1 className="mt-2 text-5xl font-semibold text-navy">{course.title}</h1>
      {product.languages ? <LanguageToggle basePath={`/learn/${product.slug}`} lang={lang} /> : null}
      <p className="mt-4 text-lg leading-8 text-muted">{course.summary}</p>
      {course.placeholder || product.lessonsReady === false ? (
        <p className="mt-4 rounded-2xl border border-orange/30 bg-white p-4 text-sm leading-6 text-navy">
          PLACEHOLDER. The finished lessons for this course are not posted yet. This page is not
          training content.
        </p>
      ) : null}
      {course.estimatedTime ? (
        <p className="mt-2 text-sm font-semibold text-navy">Estimated completion time: {course.estimatedTime}</p>
      ) : null}
      <p className="mt-3 text-sm text-muted">
        This course is self-paced. Start and finish at your own pace.
      </p>
      <PermanentAccessLinks sessionIds={session?.sessions ?? []} />
      {product.slug === "full-system" ? (
        <div className="mt-6 rounded-2xl border border-line bg-white p-4">
          <p className="font-semibold text-navy">HIPAA + OSHA Bloodborne Pathogens Training</p>
          <p className="mt-2 text-sm leading-6 text-muted">
            The Full System includes both language versions.
          </p>
          <div className="mt-3 flex flex-wrap gap-3">
            <Link href={courseHref("hipaa-osha", "en")} className="font-semibold text-navy">
              Open English version
            </Link>
            <Link href={courseHref("hipaa-osha", "es")} className="font-semibold text-navy">
              Abrir versión en español
            </Link>
          </div>
        </div>
      ) : null}
      <div className="mt-8 space-y-4">
        {course.modules.map((courseModule, index) => (
          <section key={courseModule.slug} className="rounded-2xl border border-line bg-white p-4">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-orange">
              Module {index + 1}
            </p>
            <h2 className="mt-1 text-2xl font-semibold text-navy">{courseModule.title}</h2>
            <ul className="mt-3 space-y-2">
              {courseModule.lessons.map((lesson) => (
                <li key={lesson.slug}>
                  <Link
                    href={`/learn/${course.slug}/${lesson.slug}${langQuery}`}
                    className="font-semibold text-navy no-underline hover:underline"
                  >
                    {lesson.title}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
      {course.downloads.length > 0 ? (
        <div className="mt-8">
          <h2 className="text-3xl font-semibold text-navy">Downloads</h2>
          <ul className="mt-3 space-y-2">
            {course.downloads.map((download) => (
              <li key={download.id}>
                <a
                  className="font-semibold text-navy"
                  href={`/api/download/${course.slug}/${download.id}${langQuery}`}
                >
                  {download.title}
                </a>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
      <Link
        href={`/learn/${course.slug}/complete${langQuery}`}
        className="mt-8 inline-flex min-h-12 items-center rounded-md bg-navy px-4 font-semibold text-white no-underline"
      >
        Finish course
      </Link>
    </div>
  );
}

export default function LearnPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ lang?: string }>;
}) {
  return (
    <Suspense fallback={<div className="mx-auto max-w-3xl px-4 py-12 text-muted">Opening course…</div>}>
      <LearnBody params={params} searchParams={searchParams} />
    </Suspense>
  );
}
