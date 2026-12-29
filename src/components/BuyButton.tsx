"use client";

import { useEffect, useState } from "react";

type Status = "loading" | "ready" | "soon";

export function BuyButton({
  slug,
  label,
  featured = false,
  lang = "en",
}: {
  slug: string;
  label: string;
  featured?: boolean;
  lang?: "en" | "es";
}) {
  const [status, setStatus] = useState<Status>("loading");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    let cancelled = false;
    fetch("/api/checkout/status")
      .then((response) => response.json())
      .then((data: { ready?: boolean }) => {
        if (!cancelled) setStatus(data.ready ? "ready" : "soon");
      })
      .catch(() => {
        if (!cancelled) setStatus("soon");
      });
    return () => {
      cancelled = true;
    };
  }, []);

  async function startCheckout() {
    if (status !== "ready" || busy) return;
    setBusy(true);
    setMessage("");
    try {
      const response = await fetch("/api/checkout", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ slug }),
      });
      const data = (await response.json()) as { url?: string; error?: string };
      if (!response.ok || !data.url) {
        setMessage(
          data.error ??
            (lang === "es" ? "El pago aún no está disponible." : "Checkout is not available yet."),
        );
        setBusy(false);
        return;
      }
      window.location.href = data.url;
    } catch {
      setMessage(
        lang === "es"
          ? "No se pudo abrir el pago. Inténtelo de nuevo en un momento."
          : "Checkout could not start. Try again in a moment.",
      );
      setBusy(false);
    }
  }

  const base =
    "inline-flex min-h-12 w-full items-center justify-center rounded-md px-4 text-center text-sm font-semibold sm:w-auto";

  if (status !== "ready") {
    return (
      <div className="w-full sm:w-auto">
        <button
          type="button"
          className={`${base} cursor-not-allowed border border-navy/15 bg-white text-navy`}
          disabled
        >
          {status === "loading"
            ? lang === "es"
              ? "Comprobando el pago…"
              : "Checking checkout…"
            : lang === "es"
              ? "Pago disponible pronto"
              : "Checkout coming soon"}
        </button>
        <p className="mt-2 text-xs leading-5 text-muted">
          {status === "soon"
            ? lang === "es"
              ? "Los pagos aún no están abiertos. Las páginas del curso y los precios están listos para revisar."
              : "Payments are not open yet. The course pages and prices are ready for preview."
            : lang === "es"
              ? "Confirmando si el pago está abierto."
              : "Confirming whether checkout is open."}
        </p>
      </div>
    );
  }

  return (
    <div className="w-full sm:w-auto">
      <button
        type="button"
        onClick={startCheckout}
        disabled={busy}
        className={`${base} ${
          featured ? "bg-orange text-white hover:bg-orange-dark" : "bg-navy text-white hover:bg-navy-mid"
        } disabled:opacity-70`}
      >
        {busy ? (lang === "es" ? "Abriendo el pago…" : "Opening checkout…") : label}
      </button>
      {message ? (
        <p className="mt-2 text-xs text-orange-dark" role="alert">
          {message}
        </p>
      ) : null}
    </div>
  );
}
