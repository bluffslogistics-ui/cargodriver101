import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/learn/", "/thank-you", "/access/open", "/api/", "/admin/"],
    },
  };
}
