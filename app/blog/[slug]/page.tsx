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
  const more = allPosts()
    .filter((x) => x.slug !== p.slug)
    .slice(0, 3);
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
    author: { "@type": "Organization", name: p.author, url: site.url },
    publisher: { "@id": STORE_ID },
    isPartOf: { "@id": `${site.url}/blog/#blog` },
    ...(p.takeaways.length ? { abstract: p.takeaways.join(" ") } : {}),
  };
  const jsonLd = graph(article, ...(p.faq.length ? [faqJson(p.faq)] : []));

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <PageHero crumbs={[{ label: "News & Guides", href: "/blog/" }, { label: p.title }]} label={p.category} title={p.title} intro={p.description}>
        <p className="updated">
          <time dateTime={p.date}>{fmtDate(p.date)}</time> &nbsp;·&nbsp; {p.readMins} min read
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
          <article className="prose post-body" dangerouslySetInnerHTML={{ __html: p.html }} />
          {p.faq.length > 0 && (
            <div className="post-faq faq">
              <h2>Common questions</h2>
              {p.faq.map((f, i) => (
                <details key={f.q} open={i === 0}>
                  <summary>{f.q}</summary>
                  <p>{f.a}</p>
                </details>
              ))}
            </div>
          )}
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
