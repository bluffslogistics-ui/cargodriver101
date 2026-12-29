import Link from "next/link";
import type { Product } from "@/lib/products";
import { BuyButton } from "./BuyButton";

export function ProductCard({ product }: { product: Product }) {
  return (
    <article
      className={`flex h-full flex-col rounded-2xl border bg-white p-5 shadow-sm ${
        product.hero ? "border-orange shadow-md" : "border-line"
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-orange">
          {product.hero ? "Hero course" : "Self-paced"}
        </p>
        <p className="display text-3xl font-semibold text-navy">{product.priceLabel}</p>
      </div>
      <h3 className="mt-3 text-2xl font-semibold text-navy">{product.name}</h3>
      <p className="mt-2 flex-1 text-sm leading-6 text-muted">{product.description}</p>
      {product.estimatedTime ? (
        <p className="mt-2 text-xs font-semibold uppercase tracking-[0.12em] text-navy">
          {product.estimatedTime}
        </p>
      ) : null}
      <ul className="mt-4 space-y-1.5 text-sm text-ink">
        {product.benefits.slice(0, 4).map((item) => (
          <li key={item} className="flex gap-2">
            <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-orange" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
      <div className="mt-5 flex flex-col gap-3">
        <Link
          href={`/products/${product.slug}`}
          className="text-sm font-semibold text-navy underline-offset-4 hover:underline"
        >
          View course details
        </Link>
        <BuyButton
          slug={product.slug}
          label={`Buy for ${product.priceLabel}`}
          featured={product.hero}
        />
      </div>
    </article>
  );
}
