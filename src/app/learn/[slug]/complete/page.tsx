import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { getAccessSession, sessionHasAccess } from "@/lib/access";
import { getCourse } from "@/lib/content";
import { getProduct, type ProductSlug } from "@/lib/products";

export const metadata: Metadata = {
  title: "Course complete",
  robots: { index: false, follow: false },
};

async function CompleteBody({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = getProduct(slug);
  const course = await getCourse(slug);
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
    <div className="mx-auto max-w-3xl px-4 py-12">
      <p className="text-sm font-semibold uppercase tracking-[0.16em] text-orange">Course complete</p>
      <h1 className="mt-2 text-5xl font-semibold text-navy">You finished {course.title}</h1>
      <p className="mt-4 text-lg leading-8 text-muted">
        You completed this self-paced course. You can review any lesson again whenever it suits you.
        CargoDriver101 is a training company and does not provide jobs, loads, or contracts.
      </p>
      <Link href={`/learn/${course.slug}`} className="mt-6 inline-block font-semibold text-navy">
        Back to course
      </Link>
    </div>
  );
}

export default function CompletePage({ params }: { params: Promise<{ slug: string }> }) {
  return (
    <Suspense fallback={<div className="mx-auto max-w-3xl px-4 py-12 text-muted">Opening course…</div>}>
      <CompleteBody params={params} />
    </Suspense>
  );
}
