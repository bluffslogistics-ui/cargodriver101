import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { getAccessSession, sessionHasAccess } from "@/lib/access";
import { courseLessons, findLesson, getCourse, getLessonMarkdown } from "@/lib/content";
import { DocumentLang } from "@/components/DocumentLang";
import { LessonA11y } from "@/components/LessonA11y";
import { LanguageToggle } from "@/components/LanguageToggle";
import { getProduct, parseCourseLanguage, type ProductSlug } from "@/lib/products";

export const metadata: Metadata = {
  title: "Lesson",
  robots: { index: false, follow: false },
};

async function LessonBody({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string; module: string }>;
  searchParams: Promise<{ lang?: string }>;
}) {
  const { slug, module } = await params;
  const { lang: langParam } = await searchParams;
  const lang = parseCourseLanguage(langParam);
  const product = getProduct(slug);
  const course = await getCourse(slug, lang);
  if (!product || !course) notFound();

  const session = await getAccessSession();
  if (!sessionHasAccess(session, product.slug as ProductSlug)) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-12">
        <h1 className="text-4xl font-semibold text-navy">This lesson is locked</h1>
        <Link href="/access" className="mt-4 inline-block font-semibold text-navy">
          My courses
        </Link>
      </div>
    );
  }

  const markdown = await getLessonMarkdown(slug, module, lang);
  const langQuery = product.languages ? `?lang=${lang}` : "";
  const current = findLesson(course, module);
  if (!markdown || !current) notFound();
  const body = markdown.replace(/^# .*\n+/, "");

  const lessons = courseLessons(course);
  const index = lessons.findIndex((lesson) => lesson.slug === module);
  const next = lessons[index + 1];

  return (
    <div className="mx-auto max-w-3xl px-4 py-12" lang={product.languages ? lang : "en"}>
      <DocumentLang lang={product.languages ? lang : "en"} />
      <LessonA11y />
      <Link href={`/learn/${course.slug}${langQuery}`} className="text-sm font-semibold text-navy">
        Back to {course.title}
      </Link>
      {product.languages ? (
        <LanguageToggle basePath={`/learn/${product.slug}/${module}`} lang={lang} />
      ) : null}
      {course.placeholder || product.lessonsReady === false ? (
        <p className="mt-4 rounded-2xl border border-orange/30 bg-white p-4 text-sm leading-6 text-navy">
          PLACEHOLDER. The finished lessons for this course are not posted yet. This page is not
          training content.
        </p>
      ) : null}
      <p className="mt-4 text-sm font-semibold uppercase tracking-[0.16em] text-orange">
        {current.kind === "quiz" ? "Quiz" : "Lesson"}
      </p>
      <h1 className="mt-2 text-4xl font-semibold text-navy">{current.title}</h1>
      <div className="prose-course mt-6">
        <ReactMarkdown
          remarkPlugins={[remarkGfm]}
          components={{
            h2: ({ children }) => <h2>{children}</h2>,
            h3: ({ children }) => <h2>{children}</h2>,
            h4: ({ children }) => <h3>{children}</h3>,
            th: ({ children }) => <th scope="col">{children}</th>,
            table: ({ children }) => (
              <div className="table-scroll" tabIndex={0} role="region" aria-label="Table">
                <table>{children}</table>
              </div>
            ),
          }}
        >
          {body}
        </ReactMarkdown>
      </div>
      <div className="mt-8 flex flex-wrap gap-4">
        {next ? (
          <Link
            href={`/learn/${course.slug}/${next.slug}${langQuery}`}
            className="inline-flex min-h-11 items-center rounded-md bg-orange px-4 font-semibold text-white no-underline"
          >
            Next lesson
          </Link>
        ) : (
          <Link
            href={`/learn/${course.slug}/complete${langQuery}`}
            className="inline-flex min-h-11 items-center rounded-md bg-navy px-4 font-semibold text-white no-underline"
          >
            Finish course
          </Link>
        )}
      </div>
    </div>
  );
}

export default function LessonPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string; module: string }>;
  searchParams: Promise<{ lang?: string }>;
}) {
  return (
    <Suspense fallback={<div className="mx-auto max-w-3xl px-4 py-12 text-muted">Opening lesson…</div>}>
      <LessonBody params={params} searchParams={searchParams} />
    </Suspense>
  );
}
