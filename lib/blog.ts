import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { marked } from "marked";

// External links in posts open in a new tab; internal links stay as normal site links.
marked.use({
  renderer: {
    link({ href, title, tokens }) {
      const text = this.parser.parseInline(tokens);
      const ext = /^https?:\/\//.test(href) && !href.startsWith("https://www.singhgunhousechd.com");
      const t = title ? ` title="${title}"` : "";
      return ext ? `<a href="${href}"${t} target="_blank" rel="noopener">${text}</a>` : `<a href="${href}"${t}>${text}</a>`;
    },
  },
});

/**
 * Blog / news posts live as Markdown files in /content/blog.
 * File name = URL slug (e.g. safe-storage-at-home.md -> /blog/safe-storage-at-home/).
 * Front matter: title, description, date (YYYY-MM-DD), category, image (optional /images/... path), imageAlt, author.
 * Posts dated in the future, or with draft: true, are not published.
 */
export type Post = {
  slug: string;
  title: string;
  /** Optional shorter title for search results (keep under ~48 chars). */
  seoTitle?: string;
  description: string;
  date: string;
  updated?: string;
  category: string;
  image?: string;
  imageAlt?: string;
  author: string;
  html: string;
  readMins: number;
  /** 2-4 one-line answers shown at the top ("In short"), for readers and answer engines. */
  takeaways: string[];
  /** H2 headings of the article, with anchor ids, for the table of contents. */
  toc: { id: string; text: string }[];
  /** Question and answer pairs shown at the end and marked up as FAQPage. */
  faq: { q: string; a: string }[];
};

const DIR = path.join(process.cwd(), "content/blog");
export const PER_PAGE = 12;
export const categories = ["Store News", "Shooting Sports", "Guides", "Licence Updates", "Care & Safety"] as const;

const slugify = (t: string) =>
  t
    .toLowerCase()
    .replace(/&[a-z#0-9]+;/g, "")
    .replace(/<[^>]+>/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

/** Give every H2 an id and collect them for the table of contents. */
function withToc(html: string) {
  const toc: { id: string; text: string }[] = [];
  const out = html.replace(/<h2>(.*?)<\/h2>/g, (_m, inner: string) => {
    const text = inner.replace(/<[^>]+>/g, "").replace(/&amp;/g, "&").replace(/&#39;/g, "'");
    let id = slugify(text) || `section-${toc.length + 1}`;
    if (toc.some((t) => t.id === id)) id += `-${toc.length + 1}`;
    toc.push({ id, text });
    return `<h2 id="${id}">${inner}</h2>`;
  });
  return { html: out, toc };
}

let cache: Post[] | null = null;
export function allPosts(): Post[] {
  if (cache) return cache;
  const today = new Date().toISOString().slice(0, 10);
  cache = fs
    .readdirSync(DIR)
    .filter((f) => f.endsWith(".md"))
    .map((f) => {
      const { data, content } = matter(fs.readFileSync(path.join(DIR, f), "utf8"));
      // date may be "YYYY-MM-DD" or "YYYY-MM-DDTHH:mm" (time only orders posts published the same day)
      const stamp = data.date instanceof Date ? data.date.toISOString() : String(data.date);
      const date = stamp.slice(0, 10);
      return {
        slug: f.replace(/\.md$/, ""),
        title: String(data.title),
        seoTitle: data.seoTitle ? String(data.seoTitle) : undefined,
        description: String(data.description ?? ""),
        date,
        stamp,
        updated: data.updated ? String(data.updated instanceof Date ? data.updated.toISOString().slice(0, 10) : data.updated) : undefined,
        category: String(data.category ?? "Store News"),
        image: data.image ? String(data.image) : undefined,
        imageAlt: data.imageAlt ? String(data.imageAlt) : undefined,
        author: data.author ? String(data.author) : "basudev",
        ...withToc(marked.parse(content, { async: false }) as string),
        readMins: Math.max(1, Math.ceil(content.split(/\s+/).length / 220)),
        takeaways: Array.isArray(data.takeaways) ? data.takeaways.map(String) : [],
        faq: Array.isArray(data.faq) ? data.faq.map((f: { q: unknown; a: unknown }) => ({ q: String(f.q), a: String(f.a) })) : [],
        draft: Boolean(data.draft),
      };
    })
    .filter((p) => !p.draft && p.date <= today)
    .sort((a, b) => (a.stamp < b.stamp ? 1 : a.stamp > b.stamp ? -1 : 0))
    .map(({ draft: _d, stamp: _s, ...p }) => p);
  return cache;
}
export const postBySlug = (slug: string) => allPosts().find((p) => p.slug === slug);
export const pageCount = () => Math.max(1, Math.ceil(allPosts().length / PER_PAGE));
export const postsForPage = (n: number) => allPosts().slice((n - 1) * PER_PAGE, n * PER_PAGE);
export const fmtDate = (d: string) =>
  new Date(`${d}T00:00:00`).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });
