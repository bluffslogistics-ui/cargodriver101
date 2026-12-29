"use client";

import { useState } from "react";
import { jobTypes, usStates } from "@/lib/job-options";
import type { JobListing } from "@/lib/jobs";

export function AdminJobs({ jobs }: { jobs: JobListing[] }) {
  const [message, setMessage] = useState("");

  async function act(action: string, id?: string, extra?: Record<string, unknown>) {
    setMessage("");
    const response = await fetch("/api/admin/jobs", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ action, id, ...extra }),
    });
    const data = (await response.json()) as { error?: string };
    if (!response.ok) {
      setMessage(data.error ?? "The listing could not be updated.");
      return;
    }
    window.location.reload();
  }

  async function importListings(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const pasted = String(new FormData(form).get("json") ?? "").trim();
    const file = (form.elements.namedItem("file") as HTMLInputElement | null)?.files?.[0];
    const text = file ? await file.text() : pasted;
    if (!text) {
      setMessage("Paste JSON or choose a JSON file.");
      return;
    }
    setMessage("");
    const response = await fetch("/api/admin/jobs", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ action: "import", json: text }),
    });
    const data = (await response.json()) as {
      error?: string;
      imported?: number;
      updated?: number;
      expired?: number;
    };
    if (!response.ok) {
      setMessage(data.error ?? "The listings could not be imported.");
      return;
    }
    setMessage(
      `Imported ${data.imported ?? 0}, updated ${data.updated ?? 0}, already expired ${data.expired ?? 0}. Refresh the page to see them in the list.`,
    );
  }

  async function seed(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    await act("seed", undefined, {
      title: form.get("title"),
      company: form.get("company"),
      city: form.get("city"),
      state: form.get("state"),
      jobType: form.get("jobType"),
      payInfo: form.get("payInfo"),
      description: form.get("description"),
      applyEmail: form.get("applyEmail"),
      applyUrl: form.get("applyUrl"),
      howToApply: form.get("howToApply"),
      contactEmail: form.get("contactEmail"),
      sourceUrl: form.get("sourceUrl"),
    });
  }

  return (
    <div className="mt-8 space-y-8">
      {message ? (
        <p className="text-sm text-orange-dark" role="status" aria-live="polite">
          {message}
        </p>
      ) : null}
      <ul className="space-y-3">
        {jobs.map((job) => (
          <li key={job.id} className="rounded-2xl border border-line bg-white p-5">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-orange">
              {job.status} · {job.location_label}
            </p>
            <h2 className="mt-1 text-2xl font-semibold text-navy">{job.title}</h2>
            <p className="text-sm text-muted">{job.company}</p>
            <p className="mt-2 text-sm leading-6 text-muted">{job.description}</p>
            <p className="mt-2 text-sm text-muted">
              Apply: {job.apply_email || "no email"} {job.apply_url ? `· ${job.apply_url}` : ""}
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <button type="button" className="rounded-md bg-navy px-3 py-2 text-sm font-semibold text-white" onClick={() => act("approve", job.id)}>
                Approve
              </button>
              <button type="button" className="rounded-md border border-navy/15 px-3 py-2 text-sm font-semibold text-navy" onClick={() => act("reject", job.id)}>
                Reject
              </button>
              <button type="button" className="rounded-md border border-navy/15 px-3 py-2 text-sm font-semibold text-navy" onClick={() => act("expire", job.id)}>
                Expire
              </button>
            </div>
          </li>
        ))}
      </ul>

      <form onSubmit={importListings} className="grid gap-3 rounded-2xl border border-line bg-white p-5">
        <h2 className="text-2xl font-semibold text-navy">Import external listings</h2>
        <p className="text-sm leading-6 text-muted">
          Paste or upload a JSON array. Each listing needs title, company, city, state,
          employment_type, short_description, requirements, apply_url, source, and date_found. Pay is
          optional and is shown only when present. Listings expire 30 days after date_found.
        </p>
        <label className="text-sm font-semibold text-navy">
          JSON listings
          <textarea
            name="json"
            rows={8}
            placeholder='[{"title":"...","company":"...","city":"...","state":"NE","employment_type":"...","short_description":"...","requirements":"...","apply_url":"https://...","source":"...","date_found":"2026-12-29"}]'
            className="mt-1 w-full rounded-md border border-line px-3 py-2 font-mono text-sm font-normal"
          />
        </label>
        <label className="text-sm font-semibold text-navy">
          JSON file
          <input name="file" type="file" accept="application/json,.json" className="mt-1 block text-sm font-normal" />
        </label>
        <button type="submit" className="min-h-12 rounded-md bg-navy px-4 text-sm font-semibold text-white">
          Import JSON
        </button>
      </form>

      <form onSubmit={seed} className="grid gap-3 rounded-2xl border border-line bg-white p-5">
        <h2 className="text-2xl font-semibold text-navy">Add a sample listing</h2>
        <p className="text-sm leading-6 text-muted">
          Sample listings are labeled on the public job board and are not current openings. Do not
          enter pay figures on a sample listing.
        </p>
        <label className="text-sm font-semibold text-navy">Company<input name="company" required className="mt-1 w-full rounded-md border border-line px-3 py-2 font-normal" /></label>
        <label className="text-sm font-semibold text-navy">Job title<input name="title" required className="mt-1 w-full rounded-md border border-line px-3 py-2 font-normal" /></label>
        <label className="text-sm font-semibold text-navy">City<input name="city" className="mt-1 w-full rounded-md border border-line px-3 py-2 font-normal" /></label>
        <label className="text-sm font-semibold text-navy">
          State
          <select name="state" required className="mt-1 w-full rounded-md border border-line px-3 py-2 font-normal">
            <option value="">Choose a state</option>
            {usStates.map((state) => (
              <option key={state} value={state}>{state}</option>
            ))}
          </select>
        </label>
        <label className="text-sm font-semibold text-navy">
          Job type
          <select name="jobType" required className="mt-1 w-full rounded-md border border-line px-3 py-2 font-normal">
            {jobTypes.map((type) => (
              <option key={type.value} value={type.value}>{type.label}</option>
            ))}
          </select>
        </label>
        <label className="text-sm font-semibold text-navy">Pay, only if the company provided it<input name="payInfo" className="mt-1 w-full rounded-md border border-line px-3 py-2 font-normal" /></label>
        <label className="text-sm font-semibold text-navy">Description<textarea name="description" required minLength={40} className="mt-1 w-full rounded-md border border-line px-3 py-2 font-normal" /></label>
        <label className="text-sm font-semibold text-navy">Applicant email<input name="applyEmail" type="email" className="mt-1 w-full rounded-md border border-line px-3 py-2 font-normal" /></label>
        <label className="text-sm font-semibold text-navy">Apply link (https)<input name="applyUrl" className="mt-1 w-full rounded-md border border-line px-3 py-2 font-normal" /></label>
        <label className="text-sm font-semibold text-navy">How to apply<input name="howToApply" required className="mt-1 w-full rounded-md border border-line px-3 py-2 font-normal" /></label>
        <label className="text-sm font-semibold text-navy">Source link (https)<input name="sourceUrl" className="mt-1 w-full rounded-md border border-line px-3 py-2 font-normal" /></label>
        <label className="text-sm font-semibold text-navy">Contact email<input name="contactEmail" type="email" className="mt-1 w-full rounded-md border border-line px-3 py-2 font-normal" /></label>
        <button type="submit" className="min-h-12 rounded-md bg-orange px-4 text-sm font-semibold text-white">
          Add free listing
        </button>
      </form>
    </div>
  );
}
