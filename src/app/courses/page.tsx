import type { Metadata } from "next";
import { ProductCard } from "@/components/ProductCard";
import { products } from "@/lib/products";

export const metadata: Metadata = {
  title: "Courses",
  description:
    "Compare CargoDriver101 self-paced courses: the companies list, Quick Start, Pricing and Profit, HIPAA + OSHA Bloodborne Pathogens Training, and the Full System.",
};

export default function CoursesPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <p className="text-sm font-semibold uppercase tracking-[0.16em] text-orange">Courses</p>
      <h1 className="mt-2 text-5xl font-semibold text-navy">Self-paced cargo van training</h1>
      <p className="mt-4 max-w-2xl text-lg leading-8 text-muted">
        Start and finish on your own schedule. The
        Full System is the complete path and includes the companies list, Quick Start, Pricing and
        Profit, and HIPAA + OSHA Bloodborne Pathogens Training in English and Spanish. Each product
        is sold on its own, with no upgrade credit between tiers.
      </p>
      <div className="mt-8 grid gap-5 md:grid-cols-2">
        {products.map((product) => (
          <ProductCard key={product.slug} product={product} />
        ))}
      </div>
    </div>
  );
}
