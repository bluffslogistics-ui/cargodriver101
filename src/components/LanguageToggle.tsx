import Link from "next/link";
import type { CourseLanguage } from "@/lib/products";

export function LanguageToggle({
  basePath,
  lang,
}: {
  basePath: string;
  lang: CourseLanguage;
}) {
  return (
    <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Course language">
      <Link
        href={`${basePath}?lang=en`}
        hrefLang="en"
        aria-current={lang === "en" ? "page" : undefined}
        className={`inline-flex min-h-10 items-center rounded-md px-3 text-sm font-semibold no-underline ${
          lang === "en" ? "bg-navy text-white" : "border border-line bg-white text-navy"
        }`}
      >
        English
      </Link>
      <Link
        href={`${basePath}?lang=es`}
        hrefLang="es"
        aria-current={lang === "es" ? "page" : undefined}
        className={`inline-flex min-h-10 items-center rounded-md px-3 text-sm font-semibold no-underline ${
          lang === "es" ? "bg-navy text-white" : "border border-line bg-white text-navy"
        }`}
      >
        Español
      </Link>
    </div>
  );
}
