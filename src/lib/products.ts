export type ProductSlug =
  | "companies-list"
  | "quick-start"
  | "pricing-profit"
  | "full-system";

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
};

export const productFooter =
  "CargoDriver101 is a training company. Our courses are educational and self-paced. Course completion provides a certificate of completion. CargoDriver101 provides education only and does not provide jobs, loads, or contracts.";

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
      "Downloadable list of 100 cargo van companies and load sources",
      "Links and application details",
      "Coverage areas and notes",
      "Certificate of completion",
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
      "Get ready to start your own cargo van business with a clear, step-by-step plan. Cargo Van Quick Start covers choosing a van, setting up your business, understanding commercial insurance, and planning your startup costs. Work through the self-paced lessons whenever it suits you and earn a certificate of completion.",
    benefits: [
      "Compare van types and know what to check before buying or leasing",
      "Understand the basics of forming an LLC, getting an EIN, and separating business finances",
      "Learn the main types of commercial insurance and how to compare quotes",
      "Build a startup budget that includes one-time costs, monthly expenses, and a reserve",
      "Follow a practical 30-day startup checklist",
    ],
    includes: [
      "5 modules covering cargo van work, choosing a van, business setup, insurance, and a startup plan",
      "Van comparison and used-van inspection checklist",
      "Business setup document checklist",
      "Insurance quote comparison worksheet",
      "Startup budget worksheet",
      "30-day startup checklist",
      "Pre-trip inspection checklist",
      "Certificate of completion",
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
      "Expense and mileage tracker spreadsheet",
      "Cost per mile calculator",
      "Trip profit and deadhead calculator",
      "Quote and rate sheet worksheet",
      "Monthly profit and loss review checklist",
      "Year-end tax document checklist",
      "Certificate of completion",
    ],
    estimatedTime: "About 4 hours",
    audience:
      "New and working cargo van drivers who want to understand their numbers and price their services with a clear method.",
    grants: ["pricing-profit"],
  },
  {
    slug: "full-system",
    name: "CargoDriver101 Full System",
    shortName: "Full System",
    priceCents: 9900,
    priceLabel: "$99",
    summary:
      "The complete path from startup to daily deliveries, including Quick Start, Pricing and Profit, and the 100 Companies and Load Sources List.",
    description:
      "The CargoDriver101 Full System takes you from setting up a cargo van business to managing daily deliveries. It includes the 100 Cargo Van Companies and Load Sources List, everything in Cargo Van Quick Start, and everything in Pricing and Profit for Van Drivers, plus lessons on finding and pitching work, securing cargo, DOT basics, and customer service. Complete the entire course at your own pace and receive a certificate of completion.",
    benefits: [
      "The 100 Cargo Van Companies and Load Sources List",
      "Everything from Cargo Van Quick Start and Pricing and Profit, including the expense tracker spreadsheet",
      "Practical guidance on load boards, courier companies, last-mile programs, and local business customers",
      "Lessons on cargo securement, safe handling, and preventing damage",
      "Clear explanations of USDOT numbers, interstate and intrastate work, and hours-of-service basics",
      "Ready-to-use templates for rate sheets, invoices, bills of lading, and proof of delivery",
    ],
    includes: [
      "100 Cargo Van Companies and Load Sources List",
      "Everything in Cargo Van Quick Start, including its downloads",
      "Everything in Pricing and Profit for Van Drivers, including the expense and mileage tracker",
      "DOT registration and interstate or intrastate decision worksheet",
      "Hours of service quick reference and daily time log",
      "Carrier application packet and lease-on agreement review checklist",
      "Load and broker verification checklist",
      "Application and sales prospect tracker",
      "Local business pitch scripts and email templates",
      "Cargo loading and securement checklist",
      "Rate sheet, invoice, bill of lading, and proof-of-delivery templates",
      "Customer message templates and incident report template",
      "Certificate of completion",
    ],
    note: "Inclusion in the list does not mean a company is currently hiring or has work available.",
    estimatedTime: "About 12 hours",
    audience:
      "Beginners who want one complete path from startup to daily operations, and current drivers who want to strengthen pricing, sales, and operating practices.",
    hero: true,
    grants: ["full-system", "companies-list", "quick-start", "pricing-profit"],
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
