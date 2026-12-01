import type { MetadataRoute } from "next";
import { categories, guides, products, site } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const page = (path: string, priority: number, changeFrequency: "weekly" | "monthly" | "yearly" = "monthly") => ({
    url: `${site.url}${path}`,
    lastModified: now,
    changeFrequency,
    priority,
  });
  return [
    page("/", 1, "weekly"),
    page("/the-gunroom/", 0.9, "weekly"),
    page("/licence-help/", 0.9),
    page("/services/", 0.8),
    page("/visit/", 0.8),
    page("/our-story/", 0.7),
    ...categories.map((c) => page(`/the-gunroom/${c.slug}/`, 0.8, "weekly")),
    ...products.map((p) => page(`/the-gunroom/product/${p.slug}/`, 0.6, "weekly")),
    ...guides.map((g) => page(`/licence-help/${g.slug}/`, 0.7)),
    page("/compliance/", 0.3, "yearly"),
    page("/privacy-policy/", 0.2, "yearly"),
    page("/terms-of-use/", 0.2, "yearly"),
  ];
}
