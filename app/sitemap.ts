import type { MetadataRoute } from "next";
import { categories, guides, guidesUpdated, products, site } from "@/lib/site";
import { allPosts, pageCount } from "@/lib/blog";
import { personAuthors } from "@/lib/authors";
import { imageFile } from "@/lib/seo";

export const dynamic = "force-static";

/** Date of the last content change to the core pages. Update when page copy changes. */
const SITE_UPDATED = new Date("2026-12-04T12:00:00Z");
const GUIDES_UPDATED = new Date(`${guidesUpdated} 12:00 UTC`);

export default function sitemap(): MetadataRoute.Sitemap {
  const abs = (src?: string) => (src ? [`${site.url}${imageFile(src)}`] : undefined);
  const page = (path: string, priority: number, changeFrequency: "daily" | "weekly" | "monthly" | "yearly" = "monthly", extra: Partial<MetadataRoute.Sitemap[number]> = {}) => ({
    url: `${site.url}${path}`,
    lastModified: SITE_UPDATED,
    changeFrequency,
    priority,
    ...extra,
  });
  const posts = allPosts();
  const newest = posts[0] ? new Date(`${posts[0].updated ?? posts[0].date}T12:00:00Z`) : SITE_UPDATED;
  return [
    page("/", 1, "weekly", { images: [`${site.url}/og-image.jpg`] }),
    page("/the-gunroom/", 0.9, "weekly"),
    page("/licence-help/", 0.9, "monthly", { lastModified: GUIDES_UPDATED }),
    page("/services/", 0.8),
    page("/services/air-gun-servicing/", 0.7),
    page("/visit/", 0.8),
    page("/our-story/", 0.7),
    ...categories.map((c) => page(`/the-gunroom/${c.slug}/`, 0.8, "weekly", { images: abs(c.image) })),
    ...products.map((p) => page(`/the-gunroom/product/${p.slug}/`, 0.6, "weekly", { images: abs(p.image) })),
    ...guides.map((g) => page(`/licence-help/${g.slug}/`, 0.7, "monthly", { lastModified: GUIDES_UPDATED })),
    page("/blog/", 0.8, "daily", { lastModified: newest }),
    ...Array.from({ length: pageCount() - 1 }, (_, i) => page(`/blog/page/${i + 2}/`, 0.3, "weekly", { lastModified: newest })),
    ...personAuthors().map((a) => page(a.url, 0.4, "weekly", { lastModified: newest })),
    ...posts.map((p) => page(`/blog/${p.slug}/`, 0.6, "monthly", { lastModified: new Date(`${p.updated ?? p.date}T12:00:00Z`), images: abs(p.image) })),
    page("/compliance/", 0.3, "yearly"),
    page("/privacy-policy/", 0.2, "yearly"),
    page("/terms-of-use/", 0.2, "yearly"),
  ];
}
