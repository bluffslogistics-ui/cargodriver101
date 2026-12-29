"use client";

import { useEffect } from "react";

export function LessonA11y() {
  useEffect(() => {
    document.querySelectorAll(".prose-course li input[type='checkbox']").forEach((node) => {
      const input = node as HTMLInputElement;
      const text = input.parentElement?.textContent?.replace(/\s+/g, " ").trim();
      if (text) input.setAttribute("aria-label", text);
    });
  }, []);
  return null;
}
