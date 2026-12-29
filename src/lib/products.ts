export type ProductSlug =
  | "companies-list"
  | "quick-start"
  | "pricing-profit"
  | "hipaa-osha"
  | "full-system";

export type CourseLanguage = "en" | "es";

export type Product = {
  slug: ProductSlug;
  name: string;
  shortName: string;
  priceCents: number;
  priceLabel: string;
  summary: string;
  description: string;
  benefits: string[];
  includes: string[];
  note?: string;
  estimatedTime?: string;
  audience?: string;
  hero?: boolean;
  grants: ProductSlug[];
  languages?: CourseLanguage[];
  lessonsReady?: boolean;
};

export const productFooter =
  "CargoDriver101 is a training company. Our courses are educational and self-paced. CargoDriver101 provides education only and does not provide jobs, loads, or contracts.";

export const noUpgradeCredit =
  "Each product is sold on its own. Buying a lower-priced product does not create a credit toward a higher-priced product.";

export const products: Product[] = [
  {
    slug: "companies-list",
    name: "100 Cargo Van Companies and Load Sources List",
    shortName: "Companies and Load Sources List",
    priceCents: 500,
    priceLabel: "$5",
    summary:
      "A directory of 100 courier companies, expedite carriers, last-mile delivery programs, and load boards, with links and application details in one place.",
    description:
      "Looking for places to start your search for cargo van work? This directory brings together 100 courier companies, expedite carriers, last-mile delivery programs, and load boards, with links and application details in one place. Save time searching by seeing coverage areas and signup steps side by side.",
    benefits: [
      "100 companies and load sources collected in one easy-to-use list",
      "A mix of national platforms and regional businesses",
      "Direct links to company websites and driver signup pages",
      "Coverage areas and important notes to help you decide where to apply",
      "A low-cost starting point you can refer to whenever you need it",
    ],
    includes: [
      "Downloadable list of 100 cargo van companies and load sources, in Excel and PDF",
      "Links and application details",
      "Coverage areas and notes",
    ],
    note: "Inclusion in the list does not mean a company is currently hiring or has work available.",
    grants: ["companies-list"],
  },
  {
    slug: "quick-start",
    name: "Cargo Van Quick Start",
    shortName: "Quick Start",
    priceCents: 1900,
    priceLabel: "$19",
    summary:
      "A step-by-step plan for choosing a van, setting up the business, understanding commercial insurance, and planning startup costs.",
    description:
      "Get ready to start your own cargo van business with a clear, step-by-step plan. Cargo Van Quick Start covers choosing a van, setting up your business, understanding commercial insurance, and planning your startup costs. Work through the self-paced lessons whenever it suits you.",
    benefits: [
      "Compare van types and know what to check before buying or leasing",
      "Understand the basics of forming an LLC, getting an EIN, and separating business finances",
      "Learn the main types of commercial insurance and how to compare quotes",
      "Build a startup budget that includes one-time costs, monthly expenses, and a reserve",
      "Follow a practical 30-day startup checklist",
    ],
    includes: [
      "5 modules covering cargo van work, choosing a van, business setup, insurance, and a startup plan",
      "30-day startup checklist (PDF)",
    ],
    estimatedTime: "About 3 hours",
    audience:
      "Beginners exploring cargo van work and drivers who already have a van and want to organize themselves as a business.",
    grants: ["quick-start"],
  },
  {
    slug: "pricing-profit",
    name: "Pricing and Profit for Van Drivers",
    shortName: "Pricing and Profit",
    priceCents: 3900,
    priceLabel: "$39",
    summary:
      "Calculate cost per mile, account for deadhead and fuel, and quote deliveries by the mile or by the stop. Includes an expense tracker spreadsheet.",
    description:
      "Know what each trip really costs before you agree to a price. Pricing and Profit for Van Drivers shows you how to calculate your cost per mile, account for deadhead and fuel, and quote deliveries by the mile or by the stop. You'll also get an expense tracker spreadsheet to help you organize mileage, expenses, and tax records.",
    benefits: [
      "Calculate your true cost per mile using your own expenses",
      "Compare delivery offers after counting fuel, deadhead, tolls, and time",
      "Create per-mile, per-stop, and flat-rate quotes",
      "Understand standard mileage, actual expenses, and estimated taxes for independent drivers",
      "Track income, expenses, and mileage with the included spreadsheet",
    ],
    includes: [
      "5 modules on cost per mile, trip costs, quoting, expense tracking, and 1099 taxes",
      "Expense and mileage tracker spreadsheet (Excel)",
      "Cost per mile and quote calculator (Excel)",
    ],
    estimatedTime: "About 4 hours",
    audience:
      "New and working cargo van drivers who want to understand their numbers and price their services with a clear method.",
    grants: ["pricing-profit"],
  },
  {
    slug: "hipaa-osha",
    name: "HIPAA + OSHA Bloodborne Pathogens Training",
    shortName: "HIPAA + OSHA Training",
    priceCents: 3900,
    priceLabel: "$39",
    summary:
      "Self-paced HIPAA and OSHA bloodborne pathogens training in English and Spanish. The buyer picks the language.",
    description:
      "HIPAA + OSHA Bloodborne Pathogens Training is a self-paced course offered in English and Spanish. Choose the language when you open the course. The finished lesson files are not posted yet. This page is the product listing and language choice, not the finished training.",
    benefits: [
      "One $39 purchase covers the English and Spanish versions",
      "Pick English or Spanish when you open the course",
      "Self-paced: start and finish at your own pace",
      "Included in the $99 Full System in both languages",
    ],
    includes: [
      "English course version",
      "Spanish course version",
      "Language choice when you open the course",
    ],
    note: "PLACEHOLDER: the finished HIPAA and OSHA bloodborne pathogens lessons are not posted yet. Do not treat the current lesson pages as finished training.",
    audience:
      "Drivers and owner-operators who want self-paced HIPAA and OSHA bloodborne pathogens training in English or Spanish.",
    languages: ["en", "es"],
    lessonsReady: false,
    grants: ["hipaa-osha"],
  },
  {
    slug: "full-system",
    name: "CargoDriver101 Full System",
    shortName: "Full System",
    priceCents: 9900,
    priceLabel: "$99",
    summary:
      "The complete path from startup to daily deliveries, including Quick Start, Pricing and Profit, the 100 Companies and Load Sources List, and HIPAA + OSHA Bloodborne Pathogens Training in English and Spanish.",
    description:
      "The CargoDriver101 Full System takes you from setting up a cargo van business to managing daily deliveries. It includes the 100 Cargo Van Companies and Load Sources List, everything in Cargo Van Quick Start, everything in Pricing and Profit for Van Drivers, and HIPAA + OSHA Bloodborne Pathogens Training in English and Spanish, plus lessons on finding and pitching work, securing cargo, DOT basics, and customer service. Complete the entire course at your own pace.",
    benefits: [
      "The 100 Cargo Van Companies and Load Sources List",
      "Everything from Cargo Van Quick Start and Pricing and Profit, including the expense tracker spreadsheet",
      "Practical guidance on load boards, courier companies, last-mile programs, and local business customers",
      "Lessons on cargo securement, safe handling, and preventing damage",
      "Clear explanations of USDOT numbers, interstate and intrastate work, and hours-of-service basics",
      "Ready-to-use templates for rate sheets, invoices, bills of lading, and proof of delivery",
      "HIPAA + OSHA Bloodborne Pathogens Training in English and Spanish",
    ],
    includes: [
      "100 Cargo Van Companies and Load Sources List, in Excel and PDF",
      "Everything in Cargo Van Quick Start, including the 30-day startup checklist",
      "Everything in Pricing and Profit for Van Drivers, including the expense and mileage tracker and the cost per mile and quote calculator",
      "Rate sheet template, in Word and PDF",
      "Invoice template, in Word and PDF",
      "Bill of lading and proof of delivery template, in Word and PDF",
      "HIPAA + OSHA Bloodborne Pathogens Training, English and Spanish versions",
    ],
    note: "Inclusion in the list does not mean a company is currently hiring or has work available.",
    estimatedTime: "About 12 hours",
    audience:
      "Beginners who want one complete path from startup to daily operations, and current drivers who want to strengthen pricing, sales, and operating practices.",
    hero: true,
    grants: ["full-system", "companies-list", "quick-start", "pricing-profit", "hipaa-osha"],
  },
];

export function getProduct(slug: string): Product | undefined {
  return products.find((product) => product.slug === slug);
}

export function formatPrice(cents: number): string {
  return `$${(cents / 100).toFixed(cents % 100 === 0 ? 0 : 2)}`;
}

export function grantsFor(slug: ProductSlug): ProductSlug[] {
  return getProduct(slug)?.grants ?? [];
}

export function parseCourseLanguage(value: string | string[] | undefined): CourseLanguage {
  const raw = Array.isArray(value) ? value[0] : value;
  return raw === "es" ? "es" : "en";
}

export function courseHref(slug: string, lang?: CourseLanguage): string {
  if (slug === "hipaa-osha") return `/learn/hipaa-osha?lang=${lang ?? "en"}`;
  return `/learn/${slug}`;
}
