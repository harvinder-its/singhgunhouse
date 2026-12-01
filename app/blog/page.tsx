import type { Metadata } from "next";
import { JsonLd, STORE_ID, WEBSITE_ID, graph } from "@/lib/schema";
import { pageMeta, withPlace } from "@/lib/seo";
import { BlogIndex } from "@/components/Blog";
import { postsForPage } from "@/lib/blog";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  ...pageMeta({
    title: "News & Guides for Tricity Licence Holders",
    description:
      "Shooting sports news from Punjab and the Tricity, arms licence updates and practical care guides from Singh Gun House, Sector 17, Chandigarh.",
    path: "/blog/",
  }),
  alternates: { canonical: "/blog/", types: { "application/rss+xml": "/blog/rss.xml" } },
};

export default function BlogPage() {
  const posts = postsForPage(1);
  return (
    <>
      <JsonLd
        data={graph({
          "@type": "Blog",
          "@id": `${site.url}/blog/#blog`,
          url: `${site.url}/blog/`,
          name: "Singh Gun House: News & Guides",
          description: "Shooting sports news from Punjab and the Tricity, arms licence updates and care guides.",
          inLanguage: "en-IN",
          publisher: { "@id": STORE_ID },
          isPartOf: { "@id": WEBSITE_ID },
          blogPost: posts.map((p) => ({ "@type": "BlogPosting", headline: p.title, url: `${site.url}/blog/${p.slug}/`, datePublished: p.date })),
        })}
      />
      <BlogIndex posts={posts} page={1} />
    </>
  );
}
