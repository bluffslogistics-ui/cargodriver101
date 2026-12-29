"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export function RestoreAccess() {
  const router = useRouter();
  const [sessionId, setSessionId] = useState("");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  async function restore(event: React.FormEvent) {
    event.preventDefault();
    setBusy(true);
    setMessage("");
    const response = await fetch("/api/access/claim", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ sessionId: sessionId.trim() }),
    });
    const data = (await response.json()) as { error?: string; productSlug?: string };
    setBusy(false);
    if (!response.ok || !data.productSlug) {
      setMessage(data.error ?? "Access could not be restored.");
      return;
    }
    router.push(`/learn/${data.productSlug}`);
  }

  return (
    <form onSubmit={restore} className="mt-6 rounded-2xl border border-line bg-white p-5">
      <label htmlFor="session-id" className="block text-sm font-semibold text-navy">
        Restore with a checkout session
      </label>
      <p id="session-id-help" className="mt-1 text-sm leading-6 text-muted">
        Paste the session id from your thank-you link. It starts with cs_.
      </p>
      <input
        id="session-id"
        value={sessionId}
        onChange={(event) => setSessionId(event.target.value)}
        className="mt-3 w-full rounded-md border border-line px-3 py-3 text-sm"
        autoComplete="off"
        spellCheck={false}
        required
        aria-describedby="session-id-help"
      />
      <button
        type="submit"
        disabled={busy || sessionId.trim() === ""}
        className="mt-3 inline-flex min-h-11 items-center rounded-md bg-navy px-4 text-sm font-semibold text-white disabled:opacity-60"
      >
        {busy ? "Checking…" : "Restore access"}
      </button>
      {message ? (
        <p className="mt-2 text-sm text-orange-dark" role="alert">
          {message}
        </p>
      ) : null}
    </form>
  );
}
