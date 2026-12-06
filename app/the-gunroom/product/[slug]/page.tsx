import type { Metadata } from "next";
import Link from "next/link";
import { graph, JsonLd, webPage } from "@/lib/schema";
import { imageFile, pageMeta } from "@/lib/seo";
import { notFound } from "next/navigation";
import { categoryBySlug, productBySlug, products, site, whatsappLink } from "@/lib/site";
import { Crumbs, LicenceNotice } from "@/components/page";
import ProductCard from "@/components/ProductCard";
import { Photo, ProductPhoto, SectionHead } from "@/components/ui";



type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}
export const dynamicParams = false;

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const p = productBySlug((await params).slug);
  return p
    ? pageMeta({
        title: `${p.name} in Chandigarh`,
        description: p.description,
        path: `/the-gunroom/product/${p.slug}/`,
        image: p.image ? imageFile(p.image) : undefined,
        imageAlt: p.name,
      })
    : {};
}

export default async function ProductPage({ params }: Params) {
  const p = productBySlug((await params).slug);
  if (!p) notFound();
  const cat = categoryBySlug(p.category);
  const related = [...products.filter((x) => x.slug !== p.slug && x.category === p.category), ...products.filter((x) => x.category !== p.category)].slice(0, 3);
  const licence = p.specs.find(([k]) => k === "Licence")?.[1];

  return (
    <>
      <JsonLd data={graph(webPage({ type: "ItemPage", path: `/the-gunroom/product/${p.slug}/`, name: p.name, description: p.description, extra: p.image ? { primaryImageOfPage: `${site.url}${imageFile(p.image)}` } : {} }))} />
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
              <div className="g-main">
                <ProductPhoto src={p.image} alt={p.name} sizes="(max-width: 980px) 100vw, 55vw" />
                {p.representative && <span className="rep">Representative image. Actual item may differ.</span>}
              </div>
              <div className="g-thumbs">
                {(p.gallery ?? []).map((g) => (
                  <Photo key={g} src={g} alt={`${p.name}, detail`} caption="Detail" />
                ))}
                {p.video && (
                  <video className="photo g-video" src={p.video} muted loop playsInline controls preload="metadata" poster={p.image?.replace(".webp", "-800.webp")} aria-label={`${p.name} video`} />
                )}
                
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
              {p.inStock && <p className="pill">In store now</p>}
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
        <div className="wrap lic-grid">
          <div>
            <span className="label">Before You Buy</span>
            <h2>Licence and care.</h2>
          </div>
          <div className="prose">
            <p>
              <strong>Licence:</strong> {licence}. {cat?.guide[0]}
            </p>
            <p>
              Bring your original arms licence and a matching photo ID to our store at {site.address.line1}, {site.address.city}. We
              check what your licence allows, let you handle the piece, and explain cleaning and safe storage before you take it
              home. There is no online checkout.
            </p>
            {cat?.reading?.length ? (
              <p>
                Read more:{" "}
                {cat.reading.slice(0, 3).map((r, i) => (
                  <span key={r.href}>
                    {i > 0 && ", "}
                    <Link href={r.href}>{r.label}</Link>
                  </span>
                ))}
                .
              </p>
            ) : null}
          </div>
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
