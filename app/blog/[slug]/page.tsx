import type { Metadata } from "next";
import { imageFile, pageMeta, withPlace } from "@/lib/seo";
import Link from "next/link";
import { notFound } from "next/navigation";
import { allPosts, fmtDate, postBySlug } from "@/lib/blog";
import { site } from "@/lib/site";
import { PageHero } from "@/components/page";
import { PostCard } from "@/components/Blog";
import { Img } from "@/components/ui";
import { faqJson, graph, STORE_ID } from "@/lib/schema";
import { authorFor } from "@/lib/authors";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return allPosts().map((p) => ({ slug: p.slug }));
}
export const dynamicParams = false;

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const p = postBySlug((await params).slug);
  if (!p) return {};
  return pageMeta({
    title: p.seoTitle ?? p.title,
    description: p.description,
    path: `/blog/${p.slug}/`,
    type: "article",
    image: p.image ? imageFile(p.image) : undefined,
    imageAlt: p.imageAlt,
    published: p.date,
    modified: p.updated ?? p.date,
  });
}

export default async function PostPage({ params }: Params) {
  const p = postBySlug((await params).slug);
  if (!p) notFound();
  // Related posts: same category first, then closest in date, so older posts keep earning links.
  const t0 = new Date(p.date).getTime();
  const more = allPosts()
    .filter((x) => x.slug !== p.slug)
    .map((x) => ({ x, score: (x.category === p.category ? 0 : 1e13) + Math.abs(new Date(x.date).getTime() - t0) }))
    .sort((a, b) => a.score - b.score)
    .slice(0, 3)
    .map(({ x }) => x);
  const author = authorFor(p.author);
  const authorJson =
    author.type === "Person"
      ? { "@type": "Person", name: author.name, jobTitle: author.role, url: `${site.url}${author.url}`, worksFor: { "@id": STORE_ID } }
      : { "@type": "Organization", "@id": STORE_ID, name: site.name, url: `${site.url}${author.url}` };
  const toc = [...p.toc, ...(p.faq.length ? [{ id: "common-questions", text: "Common questions" }] : [])];
  const article = {
    "@type": "BlogPosting",
    "@id": `${site.url}/blog/${p.slug}/#article`,
    headline: p.title,
    inLanguage: "en-IN",
    articleSection: p.category,
    description: p.description,
    datePublished: p.date,
    dateModified: p.updated ?? p.date,
    mainEntityOfPage: `${site.url}/blog/${p.slug}/`,
    ...(p.image ? { image: `${site.url}${imageFile(p.image)}` } : {}),
    author: authorJson,
    wordCount: p.html.replace(/<[^>]+>/g, " ").split(/\s+/).filter(Boolean).length,
    publisher: { "@id": STORE_ID },
    isPartOf: { "@id": `${site.url}/blog/#blog` },
    ...(p.takeaways.length ? { abstract: p.takeaways.join(" ") } : {}),
  };
  const jsonLd = graph(article, ...(p.faq.length ? [faqJson(p.faq)] : []));

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <PageHero crumbs={[{ label: "News & Guides", href: "/blog/" }, { label: p.title }]} label={p.category} title={p.title} intro={p.description}>
        <p className="updated post-byline">
          By{" "}
          <Link href={author.url} rel="author">
            {author.name}
          </Link>
          &nbsp;·&nbsp; <time dateTime={p.date}>{fmtDate(p.date)}</time> &nbsp;·&nbsp; {p.readMins} min read
          {p.updated && p.updated !== p.date && <> &nbsp;·&nbsp; Updated {fmtDate(p.updated)}</>}
        </p>
      </PageHero>

      <section className="pt-0">
        <div className="wrap">
          {p.image && (
            <div className="post-cover">
              <Img src={p.image} alt={p.imageAlt ?? ""} sizes="(max-width: 980px) 100vw, 1100px" priority />
            </div>
          )}
          {p.takeaways.length > 0 && (
            <aside className="post-tldr" aria-label="In short">
              <span className="label">In short</span>
              <ul>
                {p.takeaways.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </aside>
          )}
          {toc.length >= 3 && (
            <nav className="post-toc" aria-label="Table of contents">
              <details open>
                <summary>On this page</summary>
                <ol>
                  {toc.map((t) => (
                    <li key={t.id}>
                      <a href={`#${t.id}`}>{t.text}</a>
                    </li>
                  ))}
                </ol>
              </details>
            </nav>
          )}
          <article className="prose post-body" dangerouslySetInnerHTML={{ __html: p.html }} />
          {p.faq.length > 0 && (
            <div className="post-faq faq">
              <h2 id="common-questions">Common questions</h2>
              {p.faq.map((f, i) => (
                <details key={f.q} open={i === 0}>
                  <summary>{f.q}</summary>
                  <p>{f.a}</p>
                </details>
              ))}
            </div>
          )}
          <aside className="post-author" aria-label="About the author">
            <span className="pa-mark" aria-hidden="true">
              <img src="/assets/logo-icon-dark.svg" alt="" width={44} height={52} />
            </span>
            <div>
              <span className="label">About the author</span>
              <p className="pa-name">
                <Link href={author.url} rel="author">
                  {author.name}
                </Link>
              </p>
              <p className="pa-role">{author.role}</p>
              <p className="pa-bio">{author.bio}</p>
            </div>
          </aside>
          <p className="post-note">
            General information only, not legal advice. Arms licences are issued solely by the licensing authority. For anything specific to
            your licence, please <Link href="/visit/">visit the store</Link> or call <a href={`tel:${site.phone.tel}`}>{site.phone.display}</a>.
          </p>
        </div>
      </section>

      {more.length > 0 && (
        <section className="post-more">
          <div className="wrap">
            <div className="pm-head">
              <h2>More from the journal</h2>
              <Link href="/blog/" className="pc-more">
                All news & guides
              </Link>
            </div>
            <div className="post-grid">
              {more.map((m) => (
                <PostCard key={m.slug} p={m} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
