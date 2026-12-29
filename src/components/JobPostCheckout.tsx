"use client";

import { useEffect, useState } from "react";

export function JobPostCheckout() {
  const [ready, setReady] = useState<boolean | null>(null);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    fetch("/api/checkout/status")
      .then((response) => response.json())
      .then((data: { ready?: boolean }) => setReady(Boolean(data.ready)))
      .catch(() => setReady(false));
  }, []);

  async function startCheckout() {
    if (!ready || busy) return;
    setBusy(true);
    setMessage("");
    const response = await fetch("/api/checkout", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ slug: "job-listing" }),
    });
    const data = (await response.json()) as { url?: string; error?: string };
    if (!response.ok || !data.url) {
      setMessage(data.error ?? "Checkout is not available yet.");
      setBusy(false);
      return;
    }
    window.location.href = data.url;
  }

  if (ready !== true) {
    return (
      <div>
        <button
          type="button"
          disabled
          className="inline-flex min-h-12 cursor-not-allowed items-center rounded-md border border-navy/15 bg-white px-4 text-sm font-semibold text-navy"
        >
          {ready === null ? "Checking checkout…" : "Checkout coming soon"}
        </button>
        <p className="mt-2 text-xs leading-5 text-muted">
          {ready === false
            ? "Job posting payments are not open yet. The form stays closed until checkout is connected."
            : "Confirming whether checkout is open."}
        </p>
      </div>
    );
  }

  return (
    <div>
      <button
        type="button"
        onClick={startCheckout}
        disabled={busy}
        className="inline-flex min-h-12 items-center rounded-md bg-orange px-4 text-sm font-semibold text-white disabled:opacity-70"
      >
        {busy ? "Opening checkout…" : "Pay $10 to post a listing"}
      </button>
      {message ? (
        <p className="mt-2 text-sm text-orange-dark" role="alert">
          {message}
        </p>
      ) : null}
    </div>
  );
}
