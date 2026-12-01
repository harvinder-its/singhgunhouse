import type { Metadata } from "next";
import { pageMeta, withPlace } from "@/lib/seo";
import { BlogIndex } from "@/components/Blog";
import { postsForPage } from "@/lib/blog";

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
  return <BlogIndex posts={postsForPage(1)} page={1} />;
}
