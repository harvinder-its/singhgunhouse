import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { categoryBySlug, productBySlug, products, site, whatsappLink } from "@/lib/site";
import { Crumbs, LicenceNotice } from "@/components/page";
import ProductCard from "@/components/ProductCard";
import { Photo, SectionHead } from "@/components/ui";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}
export const dynamicParams = false;

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const p = productBySlug((await params).slug);
  return p ? { title: p.name, description: p.description } : {};
}

export default async function ProductPage({ params }: Params) {
  const p = productBySlug((await params).slug);
  if (!p) notFound();
  const cat = categoryBySlug(p.category);
  const related = [...products.filter((x) => x.slug !== p.slug && x.category === p.category), ...products.filter((x) => x.category !== p.category)].slice(0, 3);
  const licence = p.specs.find(([k]) => k === "Licence")?.[1];

  return (
    <>
      <section className="page-hero product-page">
        <div className="wrap">
          <Crumbs
            items={[
              { label: "The Gunroom", href: "/the-gunroom/" },
              ...(cat ? [{ label: cat.name, href: `/the-gunroom/${cat.slug}/` }] : []),
              { label: p.name },
            ]}
          />
          <div className="pd-grid">
            <div className="gallery">
              <Photo caption="Product photograph" className="g-main" />
              <div className="g-thumbs">
                <Photo caption="Detail" />
                <Photo caption="Detail" />
                <Photo caption="Detail" />
              </div>
            </div>
            <div className="pd-info">
              <span className="label">{p.kind}</span>
              <h1>{p.name}</h1>
              <p className="ph-intro">{p.description}</p>
              <dl className="specs specs-lg">
                {p.specs.map(([k, v]) => (
                  <div key={k}>
                    <dt>{k}</dt>
                    <dd>{v}</dd>
                  </div>
                ))}
                <div>
                  <dt>Price</dt>
                  <dd>On request</dd>
                </div>
              </dl>
              <div className="actions">
                <a className="btn btn-navy" href={whatsappLink(`Hello, I would like to know more about the ${p.name}.`)} target="_blank" rel="noopener">
                  Ask on WhatsApp
                </a>
                <a className="btn btn-ghost" href={`tel:${site.phone.tel}`}>
                  Call the Store
                </a>
              </div>
              {licence !== "Not required" && <LicenceNotice />}
            </div>
          </div>
        </div>
      </section>

      <section className="paper-3 bordered">
        <div className="wrap lic-grid">
          <div>
            <span className="label">Details</span>
            <h2>What is included.</h2>
          </div>
          <ul className="checklist">
            {p.included.map((i) => (
              <li key={i}>{i}</li>
            ))}
          </ul>
        </div>
      </section>

      <section>
        <div className="wrap">
          <SectionHead label="You May Also Like" title="More from the Gunroom." />
          <div className="products">
            {related.map((r) => (
              <ProductCard p={r} key={r.slug} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
