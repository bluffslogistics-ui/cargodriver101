import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { connection } from "next/server";
import { JobDisclaimer } from "@/components/JobDisclaimer";
import { jobTypeLabel, jobTypes, listPublicJobs, usStateNames, usStates } from "@/lib/jobs";

export const metadata: Metadata = {
  title: "Jobs",
  description:
    "Third-party cargo van and courier driver openings. CargoDriver101 does not hire drivers or guarantee work.",
};

async function JobsBody({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; state?: string; type?: string }>;
}) {
  await connection();
  const filters = await searchParams;
  const jobs = await listPublicJobs({
    q: filters.q,
    state: filters.state,
    type: filters.type,
  });

  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-orange">Job board</p>
          <h1 className="mt-2 text-5xl font-semibold text-navy">Cargo van and courier openings</h1>
          <p className="mt-3 max-w-2xl text-muted">
            Search listings by state and job type. External listings expire 30 days after the date
            they were found, or sooner when the source shows an earlier close. Paid listings expire
            30 days after approval.
          </p>
        </div>
        <Link
          href="/post-a-job"
          className="inline-flex min-h-12 items-center justify-center rounded-md bg-navy px-4 text-sm font-semibold text-white no-underline"
        >
          Post a job · $10
        </Link>
      </div>

      <div className="mt-6">
        <JobDisclaimer />
      </div>

      <form className="mt-6 grid gap-3 rounded-2xl border border-line bg-white p-4 md:grid-cols-4" method="get">
        <label className="text-sm font-semibold text-navy">
          Search
          <input
            name="q"
            defaultValue={filters.q ?? ""}
            className="mt-1 w-full rounded-md border border-line px-3 py-2 font-normal"
            placeholder="Company, title, or city"
          />
        </label>
        <label className="text-sm font-semibold text-navy">
          State
          <select name="state" defaultValue={filters.state ?? ""} className="mt-1 w-full rounded-md border border-line px-3 py-2 font-normal">
            <option value="">All states</option>
            {usStates.map((state) => (
              <option key={state} value={state}>
                {usStateNames[state]} ({state})
              </option>
            ))}
          </select>
        </label>
        <label className="text-sm font-semibold text-navy">
          Job type
          <select name="type" defaultValue={filters.type ?? ""} className="mt-1 w-full rounded-md border border-line px-3 py-2 font-normal">
            <option value="">All types</option>
            {jobTypes.map((type) => (
              <option key={type.value} value={type.value}>
                {type.label}
              </option>
            ))}
          </select>
        </label>
        <div className="flex items-end">
          <button type="submit" className="min-h-11 w-full rounded-md bg-orange px-4 text-sm font-semibold text-white">
            Filter
          </button>
        </div>
      </form>

      <p className="mt-6 text-sm text-muted">{jobs.length} open listing{jobs.length === 1 ? "" : "s"}</p>
      <ul className="mt-4 space-y-3">
        {jobs.map((job) => (
          <li key={job.id} className="rounded-2xl border border-line bg-white p-5">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-orange">
              {job.is_seed ? "Sample listing · " : ""}
              {job.employment_type || jobTypeLabel(job.job_type)} · {job.location_label}
            </p>
            <h2 className="mt-1 text-2xl font-semibold text-navy">
              <Link href={`/jobs/${job.id}`} className="no-underline hover:underline">
                {job.title}
              </Link>
            </h2>
            <p className="mt-1 text-sm text-muted">{job.company}</p>
            {job.pay_info ? <p className="mt-2 text-sm text-ink">{job.pay_info}</p> : null}
            {job.is_external && job.source_name ? (
              <p className="mt-2 text-sm text-muted">
                Found on {job.source_name}, apply on the employer&apos;s site
              </p>
            ) : null}
          </li>
        ))}
      </ul>
      {jobs.length === 0 ? (
        <p className="mt-6 text-muted">No open listings match those filters.</p>
      ) : null}
    </div>
  );
}

export default function JobsPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; state?: string; type?: string }>;
}) {
  return (
    <Suspense fallback={<div className="mx-auto max-w-6xl px-4 py-12 text-muted">Loading openings…</div>}>
      <JobsBody searchParams={searchParams} />
    </Suspense>
  );
}
