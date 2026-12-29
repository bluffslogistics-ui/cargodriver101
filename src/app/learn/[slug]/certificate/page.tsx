import { createHash } from "node:crypto";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { Suspense } from "react";
import { CertificateView } from "@/components/CertificateView";
import { getAccessSession, sessionHasAccess } from "@/lib/access";
import { getCourse } from "@/lib/content";
import { getProduct, type ProductSlug } from "@/lib/products";

export const metadata: Metadata = {
  title: "Certificate of completion",
  robots: { index: false, follow: false },
};

function certificateIdFor(email: string, slug: string): string {
  const digest = createHash("sha256").update(`${email}|${slug}`).digest("hex").slice(0, 8).toUpperCase();
  return `CD101-${digest}`;
}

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

  await connection();
  const issued = new Date().toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <div className="mx-auto max-w-4xl px-4 py-12">
      <CertificateView
        courseTitle={course.title}
        email={session?.email ?? ""}
        issued={issued}
        certificateId={certificateIdFor(session?.email ?? "", course.slug)}
      />
      <Link href={`/learn/${course.slug}`} className="mt-6 inline-block font-semibold text-navy print:hidden">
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
