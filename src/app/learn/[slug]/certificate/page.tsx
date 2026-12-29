import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { getAccessSession, sessionHasAccess } from "@/lib/access";
import { getCourse } from "@/lib/content";
import { getProduct, type ProductSlug } from "@/lib/products";

export const metadata: Metadata = {
  title: "Certificate of completion",
  robots: { index: false, follow: false },
};

async function CertificateBody({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = getProduct(slug);
  const course = await getCourse(slug);
  if (!product || !course) notFound();

  const session = await getAccessSession();
  if (!sessionHasAccess(session, product.slug as ProductSlug)) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-12">
        <h1 className="text-4xl font-semibold text-navy">Certificate locked</h1>
        <Link href="/access" className="mt-4 inline-block font-semibold text-navy">
          My courses
        </Link>
      </div>
    );
  }

  const issued = new Date().toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <div className="rounded-2xl border-4 border-navy bg-white p-8 text-center shadow-sm">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-orange">CargoDriver101</p>
        <h1 className="mt-3 text-5xl font-semibold text-navy">Certificate of completion</h1>
        <p className="mt-6 text-muted">This confirms completion of</p>
        <p className="mt-2 text-3xl font-semibold text-navy">{course.title}</p>
        <p className="mt-6 text-sm text-muted">Issued {issued}</p>
        {session?.email ? <p className="mt-2 text-sm text-muted">{session.email}</p> : null}
        <p className="mt-6 text-sm leading-6 text-muted">
          This certificate of completion confirms that the course was finished. It is not a government
          license or permit.
        </p>
      </div>
      <Link href={`/learn/${course.slug}`} className="mt-6 inline-block font-semibold text-navy">
        Back to course
      </Link>
    </div>
  );
}

export default function CertificatePage({ params }: { params: Promise<{ slug: string }> }) {
  return (
    <Suspense fallback={<div className="mx-auto max-w-3xl px-4 py-12 text-muted">Opening certificate…</div>}>
      <CertificateBody params={params} />
    </Suspense>
  );
}
