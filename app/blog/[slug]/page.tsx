import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { allPosts, fmtDate, postBySlug } from "@/lib/blog";
import { site } from "@/lib/site";
import { PageHero } from "@/components/page";
import { PostCard } from "@/components/Blog";
import { Img } from "@/components/ui";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return allPosts().map((p) => ({ slug: p.slug }));
}
export const dynamicParams = false;

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const p = postBySlug((await params).slug);
  if (!p) return {};
  const img = p.image ? `${site.url}${p.image.replace(/\.webp$/, "-1200.webp")}` : undefined;
  return {
    title: p.title,
    description: p.description,
    alternates: { canonical: `/blog/${p.slug}/` },
    openGraph: {
      type: "article",
      title: p.title,
      description: p.description,
      url: `/blog/${p.slug}/`,
      publishedTime: p.date,
      modifiedTime: p.updated ?? p.date,
      ...(img ? { images: [img] } : {}),
    },
  };
}

export default async function PostPage({ params }: Params) {
  const p = postBySlug((await params).slug);
  if (!p) notFound();
  const more = allPosts()
    .filter((x) => x.slug !== p.slug)
    .slice(0, 3);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: p.title,
    description: p.description,
    datePublished: p.date,
    dateModified: p.updated ?? p.date,
    mainEntityOfPage: `${site.url}/blog/${p.slug}/`,
    ...(p.image ? { image: `${site.url}${p.image}` } : {}),
    author: { "@type": "Organization", name: p.author, url: site.url },
    publisher: { "@type": "Organization", name: site.name, logo: { "@type": "ImageObject", url: `${site.url}/assets/logo-icon.png` } },
  };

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
          <article className="prose post-body" dangerouslySetInnerHTML={{ __html: p.html }} />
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
