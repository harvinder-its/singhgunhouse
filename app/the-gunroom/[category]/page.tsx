import type { Metadata } from "next";
import { JsonLd, faqJson, graph, webPage } from "@/lib/schema";
import Link from "next/link";
import { imageFile, pageMeta, withPlace } from "@/lib/seo";
import { notFound } from "next/navigation";
import { categories, categoryBySlug, products, site } from "@/lib/site";
import { LicenceNotice, PageHero } from "@/components/page";
import ProductCard from "@/components/ProductCard";
import EnquiryForm from "@/components/EnquiryForm";
import { SectionHead, TextLink } from "@/components/ui";

type Params = { params: Promise<{ category: string }> };

export function generateStaticParams() {
  return categories.map((c) => ({ category: c.slug }));
}
export const dynamicParams = false;

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const c = categoryBySlug((await params).category);
  return c ? pageMeta({ title: c.seoTitle ?? `${c.name} in Chandigarh`, description: withPlace(c.intro), path: `/the-gunroom/${c.slug}/`, image: c.image ? imageFile(c.image) : undefined, imageAlt: c.name }) : {};
}

export default async function CategoryPage({ params }: Params) {
  const c = categoryBySlug((await params).category);
  if (!c) notFound();
  const items = products.filter((p) => p.category === c.slug);

  return (
    <>
      <JsonLd data={graph(
        webPage({
          type: "CollectionPage",
          path: `/the-gunroom/${c.slug}/`,
          name: `${c.name} in Chandigarh`,
          description: c.intro,
          extra: {
            mainEntity: {
              "@type": "ItemList",
              itemListElement: items.map((p, i) => ({ "@type": "ListItem", position: i + 1, name: p.name, url: `${site.url}/the-gunroom/product/${p.slug}/` })),
            },
          },
        }),
        ...(c.faqs?.length ? [faqJson(c.faqs)] : []),
      )} />
      <PageHero
        crumbs={[{ label: "The Gunroom", href: "/the-gunroom/" }, { label: c.name }]}
        label={`The Gunroom · ${c.n}`}
        title={c.name}
        intro={c.intro}
      >
        <p className="pill">{c.licence}</p>
      </PageHero>

      <section className="featured">
        <div className="wrap">
          <SectionHead label="In Store" title={items.length ? "Selected pieces." : "Ask us what is in store."} />
          {items.length ? (
            <div className="products">
              {items.map((p) => (
                <ProductCard p={p} key={p.slug} />
              ))}
            </div>
          ) : (
            <div className="empty">
              <p>
                Pieces in this category change often and many are one of a kind. Call or message us and we will tell you what is
                available.
              </p>
            </div>
          )}
          <p className="fine">Availability and specifications are confirmed in store. Prices on request.</p>
        </div>
      </section>

      <section>
        <div className="wrap lic-grid">
          <div>
            <span className="label">Buying Guide</span>
            <h2>Before you choose.</h2>
            <LicenceNotice />
          </div>
          <ol className="checklist">
            {c.guide.map((g) => (
              <li key={g}>{g}</li>
            ))}
            <li>
              {c.slug === "air-guns" ? (
                <>
                  Not sure if a model needs a licence? <TextLink href="/licence-help/air-gun-licence-rules/">Read our air gun licence guide</TextLink>
                </>
              ) : (
                <>
                  Unsure about your licence? <TextLink href="/licence-help/">Read our licence guides</TextLink>
                </>
              )}
            </li>
          </ol>
        </div>
      </section>

      {c.sections?.length ? (
        <section className="pt-0">
          <div className="wrap">
            <article className="prose guide-body cat-guide">
              {c.sections.map((sec) => (
                <div key={sec.h}>
                  <h2>{sec.h}</h2>
                  {sec.p.map((t) => (
                    <p key={t.slice(0, 40)}>{t}</p>
                  ))}
                </div>
              ))}
            </article>
          </div>
        </section>
      ) : null}

      {(c.faqs?.length || c.reading?.length) ? (
        <section className="paper-2">
          <div className="wrap lic-grid">
            <div>
              <span className="label">Questions</span>
              <h2>Common questions.</h2>
              {c.reading?.length ? (
                <div className="cat-reading">
                  <p className="label">Further reading</p>
                  <ul>
                    {c.reading.map((r) => (
                      <li key={r.href}>
                        <Link href={r.href}>{r.label}</Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}
            </div>
            <div className="faq">
              {c.faqs?.map((f, i) => (
                <details key={f.q} open={i === 0}>
                  <summary>{f.q}</summary>
                  <p>{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <section className="licence">
        <div className="wrap form-wrap">
          <EnquiryForm dark={false} title={`Ask about ${c.name.toLowerCase()}`} intro="Tell us what you are looking for. We reply by phone or email during store hours." />
        </div>
      </section>
    </>
  );
}
