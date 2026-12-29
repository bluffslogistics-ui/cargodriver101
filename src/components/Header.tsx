"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { nav } from "@/lib/site";
import { Logo } from "./Logo";

export function Header() {
  const [open, setOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        menuButtonRef.current?.focus();
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-navy-deep/95 text-white backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
        <Logo light />
        <nav aria-label="Primary" className="hidden items-center gap-6 text-sm font-medium md:flex">
          {nav.map((item) => (
            <Link key={item.href} href={item.href} className="text-white/85 no-underline hover:text-white">
              {item.label}
            </Link>
          ))}
          <Link
            href="/products/full-system"
            className="rounded-md bg-orange px-3.5 py-2 font-semibold text-white no-underline hover:bg-orange-dark"
          >
            Full System · $99
          </Link>
        </nav>
        <button
          ref={menuButtonRef}
          type="button"
          className="rounded-md border border-white/20 px-3 py-2 text-sm md:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? "Close menu" : "Open menu"}
        </button>
      </div>
      {open ? (
        <nav id="mobile-nav" aria-label="Mobile" className="border-t border-white/10 px-4 py-3 md:hidden">
          <div className="flex flex-col gap-3 text-sm">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-white/90 no-underline"
                onClick={() => setOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/products/full-system"
              className="rounded-md bg-orange px-3.5 py-2 text-center font-semibold text-white no-underline"
              onClick={() => setOpen(false)}
            >
              Full System · $99
            </Link>
          </div>
        </nav>
      ) : null}
    </header>
  );
}
