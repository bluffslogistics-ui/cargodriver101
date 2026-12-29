"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export function AccessClaim({ sessionId, productSlug }: { sessionId: string; productSlug: string }) {
  const [state, setState] = useState<"working" | "ready" | "error">("working");
  const [message, setMessage] = useState("Opening your purchase…");

  useEffect(() => {
    let cancelled = false;
    fetch("/api/access/claim", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ sessionId }),
    })
      .then(async (response) => {
        const data = (await response.json()) as { error?: string };
        if (cancelled) return;
        if (!response.ok) {
          setState("error");
          setMessage(data.error ?? "Access could not be opened yet.");
          return;
        }
        setState("ready");
        setMessage("Your purchase is ready.");
      })
      .catch(() => {
        if (!cancelled) {
          setState("error");
          setMessage("Access could not be opened. Try My courses in a moment.");
        }
      });
    return () => {
      cancelled = true;
    };
  }, [sessionId]);

  return (
    <div className="mt-6">
      <p className="text-muted">{message}</p>
      {state === "ready" ? (
        <Link
          href={`/learn/${productSlug}`}
          className="mt-4 inline-flex min-h-12 items-center rounded-md bg-orange px-4 font-semibold text-white no-underline"
        >
          Open your course
        </Link>
      ) : null}
    </div>
  );
}
