import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { connection } from "next/server";
import { JobDisclaimer } from "@/components/JobDisclaimer";
import { getPublicJob, jobTypeLabel } from "@/lib/jobs";

export const metadata: Metadata = {
  title: "Opening",
  robots: { index: true, follow: true },
};

async function JobBody({ params }: { params: Promise<{ id: string }> }) {
  await connection();
  const { id } = await params;
  const job = await getPublicJob(id);
  if (!job) notFound();

  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <Link href="/jobs" className="text-sm font-semibold text-navy">
        Back to jobs
      </Link>
      <p className="mt-4 text-sm font-semibold uppercase tracking-[0.16em] text-orange">
        {job.is_seed ? "Sample listing · " : ""}
        {job.employment_type || jobTypeLabel(job.job_type)} · {job.location_label}
      </p>
      {job.is_seed ? (
        <p className="mt-3 rounded-xl border border-line bg-white px-4 py-3 text-sm leading-6 text-navy">
          Sample listing. This is an example of how a job board listing looks. It is not a current
          opening.
        </p>
      ) : null}
      <h1 className="mt-2 text-4xl font-semibold text-navy">{job.title}</h1>
      <p className="mt-2 text-lg text-muted">{job.company}</p>
      {job.is_external && job.source_name ? (
        <p className="mt-3 text-sm leading-6 text-muted">
          Found on {job.source_name}, apply on the employer&apos;s site
        </p>
      ) : null}
      <div className="mt-6">
        <JobDisclaimer />
      </div>
      {job.pay_info ? (
        <section className="mt-6">
          <h2 className="text-2xl font-semibold text-navy">Pay information</h2>
          <p className="mt-2 leading-7 text-muted">{job.pay_info}</p>
        </section>
      ) : null}
      <section className="mt-6">
        <h2 className="text-2xl font-semibold text-navy">Description</h2>
        <p className="mt-2 whitespace-pre-wrap leading-7 text-muted">{job.description}</p>
      </section>
      {job.requirements ? (
        <section className="mt-6">
          <h2 className="text-2xl font-semibold text-navy">Requirements</h2>
          <p className="mt-2 whitespace-pre-wrap leading-7 text-muted">{job.requirements}</p>
        </section>
      ) : null}
      <section className="mt-6">
        <h2 className="text-2xl font-semibold text-navy">How to apply</h2>
        {job.is_external ? (
          <p className="mt-2 leading-7 text-muted">
            Apply on the employer&apos;s site. CargoDriver101 does not receive applications.
          </p>
        ) : (
          <p className="mt-2 leading-7 text-muted">{job.how_to_apply}</p>
        )}
        <div className="mt-4 flex flex-col gap-2">
          {job.apply_email ? (
            <a className="font-semibold text-navy" href={`mailto:${job.apply_email}`}>
              Email {job.apply_email}
            </a>
          ) : null}
          {job.apply_url ? (
            <a
              className="inline-flex min-h-12 w-fit items-center justify-center rounded-md bg-orange px-4 text-sm font-semibold text-white no-underline hover:bg-orange-dark"
              href={job.apply_url}
              target="_blank"
              rel="noopener noreferrer"
            >
              Apply
            </a>
          ) : null}
        </div>
      </section>
      {job.source_url ? (
        <p className="mt-6 text-sm text-muted">
          Source:{" "}
          <a href={job.source_url} target="_blank" rel="noopener noreferrer" className="font-semibold text-navy">
            {job.source_name ?? "Original posting"}
          </a>
        </p>
      ) : null}
      {job.date_found ? (
        <p className="mt-2 text-sm text-muted">
          Found{" "}
          {new Date(
            String(job.date_found).includes("T")
              ? String(job.date_found)
              : `${String(job.date_found).slice(0, 10)}T00:00:00Z`,
          ).toLocaleDateString("en-US")}
          .
        </p>
      ) : null}
      {job.expires_at ? (
        <p className="mt-2 text-sm text-muted">
          This listing expires {new Date(job.expires_at).toLocaleDateString("en-US")}.
        </p>
      ) : null}
    </div>
  );
}

export default function JobDetailPage({ params }: { params: Promise<{ id: string }> }) {
  return (
    <Suspense fallback={<div className="mx-auto max-w-3xl px-4 py-12 text-muted">Loading listing…</div>}>
      <JobBody params={params} />
    </Suspense>
  );
}
