import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { getAccessSession, sessionHasAccess } from "@/lib/access";
import { courseLessons, findLesson, getCourse, getLessonMarkdown } from "@/lib/content";
import { getProduct, type ProductSlug } from "@/lib/products";

export const metadata: Metadata = {
  title: "Lesson",
  robots: { index: false, follow: false },
};

async function LessonBody({
  params,
}: {
  params: Promise<{ slug: string; module: string }>;
}) {
  const { slug, module } = await params;
  const product = getProduct(slug);
  const course = await getCourse(slug);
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

  const markdown = await getLessonMarkdown(slug, module);
  const current = findLesson(course, module);
  if (!markdown || !current) notFound();
  const body = markdown.replace(/^# .*\n+/, "");

  const lessons = courseLessons(course);
  const index = lessons.findIndex((lesson) => lesson.slug === module);
  const next = lessons[index + 1];

  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <Link href={`/learn/${course.slug}`} className="text-sm font-semibold text-navy">
        Back to {course.title}
      </Link>
      <p className="mt-4 text-sm font-semibold uppercase tracking-[0.16em] text-orange">
        {current.kind === "quiz" ? "Quiz" : "Lesson"}
      </p>
      <h1 className="mt-2 text-4xl font-semibold text-navy">{current.title}</h1>
      <div className="prose-course mt-6">
        <ReactMarkdown remarkPlugins={[remarkGfm]}>{body}</ReactMarkdown>
      </div>
      <div className="mt-8 flex flex-wrap gap-4">
        {next ? (
          <Link
            href={`/learn/${course.slug}/${next.slug}`}
            className="inline-flex min-h-11 items-center rounded-md bg-orange px-4 font-semibold text-white no-underline"
          >
            Next lesson
          </Link>
        ) : (
          <Link
            href={`/learn/${course.slug}/certificate`}
            className="inline-flex min-h-11 items-center rounded-md bg-navy px-4 font-semibold text-white no-underline"
          >
            Certificate of completion
          </Link>
        )}
      </div>
    </div>
  );
}

export default function LessonPage({
  params,
}: {
  params: Promise<{ slug: string; module: string }>;
}) {
  return (
    <Suspense fallback={<div className="mx-auto max-w-3xl px-4 py-12 text-muted">Opening lesson…</div>}>
      <LessonBody params={params} />
    </Suspense>
  );
}
