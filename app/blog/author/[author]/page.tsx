import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd, STORE_ID, graph, webPage } from "@/lib/schema";
import { pageMeta } from "@/lib/seo";
import { authorBySlug, personAuthors } from "@/lib/authors";
import { allPosts, categories } from "@/lib/blog";
import { site } from "@/lib/site";
import { PageHero } from "@/components/page";
import { PostCard } from "@/components/Blog";

type Params = { params: Promise<{ author: string }> };

export function generateStaticParams() {
  return personAuthors().map((a) => ({ author: a.slug! }));
}
export const dynamicParams = false;

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const a = authorBySlug((await params).author);
  if (!a) return {};
  return pageMeta({
    title: `${a.name}: Articles, News & Licence Guides`,
    description: `Articles by ${a.name}: shooting sports news from Punjab and the Tricity, licence updates and care guides from Singh Gun House, Sector 17, Chandigarh.`,
    path: a.url,
  });
}

export default async function AuthorPage({ params }: Params) {
  const a = authorBySlug((await params).author);
  if (!a) notFound();
  const posts = allPosts().filter((p) => p.author === a.key);
  const topics = categories.filter((c) => posts.some((p) => p.category === c));

  return (
    <>
      <JsonLd
        data={graph(
          webPage({ type: "ProfilePage", path: a.url, name: a.name, description: a.bio, extra: { mainEntity: { "@id": `${site.url}${a.url}#person` } } }),
          {
            "@type": "Person",
            "@id": `${site.url}${a.url}#person`,
            name: a.name,
            url: `${site.url}${a.url}`,
            jobTitle: "Writer, Singh Gun House journal",
            description: a.bio,
            worksFor: { "@id": STORE_ID },
            knowsAbout: ["Arms licences in Chandigarh, Punjab and Haryana", "Sport shooting in Punjab", "Firearm care and safe custody"],
          },
        )}
      />
      <PageHero
        crumbs={[{ label: "News & Guides", href: "/blog/" }, { label: a.name }]}
        label="Author"
        title={a.name}
        intro={a.role}
      />
      <section className="pt-0">
        <div className="wrap">
          <div className="prose author-bio">
            <p>{a.bio}</p>
            {topics.length > 0 && (
              <p>
                Writes about: <strong>{topics.join(", ")}</strong>. For licence questions, see the{" "}
                <Link href="/licence-help/">Licence Help Centre</Link>, or read <Link href="/our-story/">our story</Link>.
              </p>
            )}
          </div>
          <h2 className="author-list-h">Articles by {a.name}</h2>
          <div className="post-grid">
            {posts.map((p) => (
              <PostCard key={p.slug} p={p} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
