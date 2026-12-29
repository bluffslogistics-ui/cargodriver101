"use client";

import { useState } from "react";

export function RecoverAccessForm() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  async function recover(event: React.FormEvent) {
    event.preventDefault();
    setBusy(true);
    setMessage("");
    const response = await fetch("/api/access/recover", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ email: email.trim() }),
    });
    const data = (await response.json()) as { error?: string; message?: string };
    setBusy(false);
    setMessage(data.message ?? data.error ?? "The request could not be completed.");
  }

  return (
    <form onSubmit={recover} className="mt-8 rounded-2xl border border-line bg-white p-5">
      <label htmlFor="purchase-email" className="block text-sm font-semibold text-navy">
        Purchase email
      </label>
      <p id="purchase-email-help" className="mt-1 text-sm leading-6 text-muted">
        Enter the email used at checkout. If it matches a paid purchase, we email the access link.
        The link is never shown on this page.
      </p>
      <input
        id="purchase-email"
        type="email"
        value={email}
        onChange={(event) => setEmail(event.target.value)}
        className="mt-3 w-full rounded-md border border-line px-3 py-3 text-sm"
        autoComplete="email"
        required
        aria-describedby="purchase-email-help"
        aria-invalid={message && !message.startsWith("If that email") ? true : undefined}
      />
      <button
        type="submit"
        disabled={busy || email.trim() === ""}
        className="mt-3 inline-flex min-h-11 items-center rounded-md bg-navy px-4 text-sm font-semibold text-white disabled:opacity-60"
      >
        {busy ? "Sending…" : "Email my access link"}
      </button>
      {message ? (
        <p className="mt-3 text-sm leading-6 text-muted" role="status" aria-live="polite">
          {message}
        </p>
      ) : null}
    </form>
  );
}
