"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export function AccessClaim({ sessionId, productSlug }: { sessionId: string; productSlug: string }) {
  const router = useRouter();
  const [state, setState] = useState<"working" | "ready" | "error">("working");
  const [message, setMessage] = useState("Opening your purchase…");
  const [accessUrl, setAccessUrl] = useState("");

  useEffect(() => {
    let cancelled = false;
    fetch("/api/access/claim", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ sessionId }),
    })
      .then(async (response) => {
        const data = (await response.json()) as {
          error?: string;
          accessUrl?: string;
          productSlug?: string;
        };
        if (cancelled) return;
        if (!response.ok) {
          setState("error");
          setMessage(data.error ?? "Access could not be opened yet.");
          return;
        }
        setAccessUrl(data.accessUrl ?? "");
        setState("ready");
        setMessage("Your course is open. Bookmark the access link below so you can return from any device.");
        window.setTimeout(() => {
          router.replace(`/learn/${data.productSlug ?? productSlug}`);
        }, 2500);
      })
      .catch(() => {
        if (!cancelled) {
          setState("error");
          setMessage("Access could not be opened. Try Get back into my course in a moment.");
        }
      });
    return () => {
      cancelled = true;
    };
  }, [productSlug, router, sessionId]);

  return (
    <div className="mt-6">
      <p className="text-muted">{message}</p>
      {state === "ready" && accessUrl ? (
        <div className="mt-4 rounded-2xl border border-line bg-white p-4">
          <p className="text-sm font-semibold text-navy">Permanent access link</p>
          <p className="mt-2 break-all text-sm text-muted">{accessUrl}</p>
          <p className="mt-2 text-sm text-muted">
            This signed link is tied to your Stripe checkout session and does not expire.
          </p>
        </div>
      ) : null}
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
