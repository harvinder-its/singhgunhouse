import type { Metadata } from "next";
import { BlogIndex } from "@/components/Blog";
import { postsForPage } from "@/lib/blog";

export const metadata: Metadata = {
  title: "News & Guides",
  description:
    "Store news, arms licence updates and practical guidance on the care and safe keeping of sporting arms from Singh Gun House, Sector 17, Chandigarh.",
  alternates: { canonical: "/blog/", types: { "application/rss+xml": "/blog/rss.xml" } },
};

export default function BlogPage() {
  return <BlogIndex posts={postsForPage(1)} page={1} />;
}
