import type { MetadataRoute } from "next";
import { products } from "@/lib/products";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "",
    "/courses",
    "/about",
    "/contact",
    "/terms",
    "/privacy",
    "/refund",
    "/accessibility",
    "/jobs",
    "/post-a-job",
    "/access",
    "/get-back-into-my-course",
    ...products.map((product) => `/products/${product.slug}`),
  ];
  return paths.map((path) => ({
    url: path || "/",
    changeFrequency: "weekly",
    priority: path === "" ? 1 : 0.7,
  }));
}
