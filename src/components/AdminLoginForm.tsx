"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export function AdminLoginForm() {
  const router = useRouter();
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setMessage("");
    const form = new FormData(event.currentTarget);
    const response = await fetch("/api/admin/login", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ token: form.get("token") }),
    });
    const data = (await response.json()) as { error?: string };
    setBusy(false);
    if (!response.ok) {
      setMessage(data.error ?? "Admin access was not granted.");
      return;
    }
    router.refresh();
  }

  return (
    <form onSubmit={submit} className="mt-6 rounded-2xl border border-line bg-white p-5">
      <label className="text-sm font-semibold text-navy">
        Admin token
        <input
          name="token"
          type="password"
          required
          autoComplete="off"
          className="mt-1 w-full rounded-md border border-line px-3 py-2 font-normal"
        />
      </label>
      <button
        type="submit"
        disabled={busy}
        className="mt-4 min-h-12 rounded-md bg-navy px-4 text-sm font-semibold text-white disabled:opacity-70"
      >
        {busy ? "Checking…" : "Open admin"}
      </button>
      {message ? (
        <p className="mt-3 text-sm text-orange-dark" role="alert">
          {message}
        </p>
      ) : null}
    </form>
  );
}
