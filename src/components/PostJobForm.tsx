"use client";

import { useState } from "react";
import { jobTypes, usStates } from "@/lib/job-options";

export function PostJobForm({ sessionId }: { sessionId: string }) {
  const [message, setMessage] = useState("");
  const [done, setDone] = useState(false);
  const [busy, setBusy] = useState(false);

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setMessage("");
    const form = new FormData(event.currentTarget);
    const response = await fetch("/api/jobs", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        sessionId,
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
      }),
    });
    const data = (await response.json()) as { error?: string };
    setBusy(false);
    if (!response.ok) {
      setMessage(data.error ?? "The listing could not be submitted.");
      return;
    }
    setDone(true);
  }

  if (done) {
    return (
      <p className="rounded-2xl border border-line bg-white p-5 text-muted">
        The listing was submitted and is pending review. It appears on the job board only after
        approval.
      </p>
    );
  }

  return (
    <form onSubmit={submit} className="mt-6 grid gap-4 rounded-2xl border border-line bg-white p-5">
      <Field name="company" label="Company" required />
      <Field name="title" label="Job title" required />
      <Field name="city" label="City" />
      <label className="text-sm font-semibold text-navy">
        State
        <select name="state" required className="mt-1 w-full rounded-md border border-line px-3 py-2 font-normal">
          <option value="">Choose a state</option>
          {usStates.map((state) => (
            <option key={state} value={state}>
              {state}
            </option>
          ))}
        </select>
      </label>
      <label className="text-sm font-semibold text-navy">
        Job type
        <select name="jobType" required className="mt-1 w-full rounded-md border border-line px-3 py-2 font-normal">
          {jobTypes.map((type) => (
            <option key={type.value} value={type.value}>
              {type.label}
            </option>
          ))}
        </select>
      </label>
      <Field name="payInfo" label="Pay information, only if you want it shown" />
      <label className="text-sm font-semibold text-navy">
        Description
        <textarea name="description" required minLength={40} rows={6} className="mt-1 w-full rounded-md border border-line px-3 py-2 font-normal" />
      </label>
      <Field name="applyEmail" label="Applicant email" type="email" />
      <Field name="applyUrl" label="Apply link (https)" />
      <Field name="howToApply" label="How to apply" required />
      <Field name="contactEmail" label="Your contact email" type="email" required />
      <p className="text-xs leading-5 text-muted">
        Provide an applicant email or an apply link. Listings are reviewed before they appear. The
        $10 fee is not refundable.
      </p>
      <button type="submit" disabled={busy} className="min-h-12 rounded-md bg-navy px-4 text-sm font-semibold text-white disabled:opacity-70">
        {busy ? "Submitting…" : "Submit listing for review"}
      </button>
      {message ? (
        <p className="text-sm text-orange-dark" role="alert">
          {message}
        </p>
      ) : null}
    </form>
  );
}

function Field({
  name,
  label,
  required,
  type = "text",
}: {
  name: string;
  label: string;
  required?: boolean;
  type?: string;
}) {
  return (
    <label className="text-sm font-semibold text-navy">
      {label}
      <input
        name={name}
        type={type}
        required={required}
        className="mt-1 w-full rounded-md border border-line px-3 py-2 font-normal"
      />
    </label>
  );
}
