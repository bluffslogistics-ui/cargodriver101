"use client";

import { useEffect } from "react";

export function DocumentLang({ lang }: { lang: "en" | "es" }) {
  useEffect(() => {
    const previous = document.documentElement.lang;
    document.documentElement.lang = lang;
    return () => {
      document.documentElement.lang = previous || "en";
    };
  }, [lang]);
  return null;
}
