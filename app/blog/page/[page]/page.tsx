import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BlogIndex } from "@/components/Blog";
import { pageCount, postsForPage } from "@/lib/blog";

type Params = { params: Promise<{ page: string }> };

export function generateStaticParams() {
  const n = pageCount();
  // Next needs at least one param for static export; page 2 404s until there are enough posts.
  return n > 1 ? Array.from({ length: n - 1 }, (_, i) => ({ page: String(i + 2) })) : [{ page: "2" }];
}
export const dynamicParams = false;

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const n = Number((await params).page);
  return { title: `News & Guides, page ${n}`, alternates: { canonical: `/blog/page/${n}/` }, robots: n > pageCount() ? { index: false } : undefined };
}

export default async function BlogPaged({ params }: Params) {
  const n = Number((await params).page);
  if (!Number.isInteger(n) || n < 2 || n > pageCount()) notFound();
  return <BlogIndex posts={postsForPage(n)} page={n} />;
}
