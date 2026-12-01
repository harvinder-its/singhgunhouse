import type { Metadata } from "next";
import { JsonLd, graph, webPage } from "@/lib/schema";
import { pageMeta, withPlace } from "@/lib/seo";
import Link from "next/link";
import { categories, products, site, whatsappLink } from "@/lib/site";
import { CtaBand, LicenceNotice, PageHero } from "@/components/page";
import ProductCard from "@/components/ProductCard";
import { Arrow, Photo, SectionHead, TextLink } from "@/components/ui";

export const metadata: Metadata = pageMeta({
  title: "Firearms, Air Guns & Accessories in Chandigarh",
  description: "Pistols, revolvers, rifles, shotguns, air guns and accessories at Singh Gun House, Sector 17, Chandigarh. Sold in person, only to valid licence holders.",
  path: "/the-gunroom/",
});

export default function Gunroom() {
  return (
    <>
      <JsonLd data={graph(
        webPage({
          type: "CollectionPage",
          path: "/the-gunroom/",
          name: "The Gunroom",
          description: "Firearms, air guns and accessories at Singh Gun House, Chandigarh. Sold in person to valid licence holders.",
          extra: {
            mainEntity: {
              "@type": "ItemList",
              itemListElement: categories.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.name, url: `${site.url}/the-gunroom/${c.slug}/` })),
            },
          },
        }),
      )} />
      <PageHero
        crumbs={[{ label: "The Gunroom" }]}
        label="The Gunroom"
        title={
          <>
            What we stock, <em>and how to buy.</em>
          </>
        }
        intro="Indian and imported makes, chosen with care. Browse here, then visit us in Sector 17. Every licensed item is sold in person, against a valid arms licence."
      >
        <LicenceNotice />
      </PageHero>

      <section className="pt-0">
        <div className="wrap">
          <h2 className="sr-only">Browse by category</h2>
          <div className="cats">
            {categories.map((c) => (
              <Link className="cat" href={`/the-gunroom/${c.slug}/`} key={c.slug}>
                <Photo src={c.image} alt="" caption="Store photograph" />
                <div className="cat-body">
                  <span className="n">{c.n}</span>
                  <h3>{c.name}</h3>
                  <Arrow />
                  <p>{c.text}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="featured">
        <div className="wrap">
          <SectionHead label="Featured" title="A few pieces worth a closer look." intro="Prices are shared in store or on request." />
          <div className="products">
            {products.map((p) => (
              <ProductCard p={p} key={p.slug} />
            ))}
          </div>
        </div>
      </section>

      <section>
        <div className="wrap">
          <SectionHead label="How to Enquire" title="Three ways to reach us." />
          <div className="svc svc-3">
            <div className="svc-item">
              <span className="n">01</span>
              <h3>Call</h3>
              <p>Speak to us during store hours on {site.phone.display}.</p>
              <p className="more">
                <TextLink href={`tel:${site.phone.tel}`}>Call the store</TextLink>
              </p>
            </div>
            <div className="svc-item">
              <span className="n">02</span>
              <h3>WhatsApp</h3>
              <p>Send us the item you are interested in and we will reply during store hours.</p>
              <p className="more">
                <TextLink href={whatsappLink()} external>
                  Message on WhatsApp
                </TextLink>
              </p>
            </div>
            <div className="svc-item">
              <span className="n">03</span>
              <h3>Visit</h3>
              <p>See and handle the piece in store. Bring your licence and photo ID.</p>
              <p className="more">
                <TextLink href="/visit/">Plan your visit</TextLink>
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="licence">
        <div className="wrap reminder">
          <div>
            <span className="label">Licence Reminder</span>
            <h2>Need a licence, or a change to yours?</h2>
          </div>
          <div>
            <p className="intro">
              Our Licence Help Centre explains new licences, renewals, transfers and bore endorsements in plain language.
            </p>
            <p className="more">
              <TextLink href="/licence-help/">Go to Licence Help</TextLink>
            </p>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
