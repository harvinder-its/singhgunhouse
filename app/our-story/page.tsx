import type { Metadata } from "next";
import { JsonLd, graph, webPage } from "@/lib/schema";
import { pageMeta, withPlace } from "@/lib/seo";
import { principles, site, timeline } from "@/lib/site";
import { CtaBand, PageHero } from "@/components/page";
import { Photo } from "@/components/ui";

export const metadata: Metadata = pageMeta({
  title: "Our Story: A Family Gun House Since 1975",
  description: "The story of Singh Gun House, a family-run licensed arms dealer at SCO 38-39, Sector 17-A, Chandigarh since 1975, trusted across the Tricity.",
  path: "/our-story/",
});

export default function OurStory() {
  return (
    <>
      <JsonLd data={graph(webPage({ type: "AboutPage", path: "/our-story/", name: "Our Story", description: "The story of Singh Gun House, a family-run licensed arms dealer in Sector 17, Chandigarh since 1975." }))} />
      <PageHero
        dark
        crumbs={[{ label: "Our Story" }]}
        label="Our Story"
        title={
          <>
            Since 1975, <em>in the heart of Chandigarh.</em>
          </>
        }
        intro="Five decades at the same address in Sector 17. A family business built on trust, honest advice and doing everything by the book."
        aside={
          <figure className="facade facade-sm">
            <Photo src="/images/singh-gun-house-storefront-sector-17-chandigarh.webp" alt="Singh Gun House storefront at SCO 38-39, Sector 17-A, Chandigarh" caption="" className="facade-photo" sizes="(max-width: 980px) 100vw, 40vw" priority />
          </figure>
        }
      />

      <section>
        <div className="wrap split">
          <Photo src="/images/bolt-action-rifles-gun-rack-chandigarh.webp" alt="Sporting rifles in the rack at Singh Gun House, Sector 17, Chandigarh" caption="" className="tall" sizes="(max-width: 980px) 100vw, 45vw" />
          <div className="prose">
            <span className="label">How It Began</span>
            <h2>A small counter in a new city.</h2>
            <p>
              Singh Gun House opened at SCO 38-39, Sector 17-A in {site.founded}, when Chandigarh&rsquo;s commercial heart was still
              young. From the beginning, the idea was simple: offer genuine products, explain every rule clearly, and treat every
              customer as someone we would see again.
            </p>
            <p>
              Over the years the city grew around us. Customers who first came in with their parents now bring their own children,
              and the counter has stayed where it always was.
            </p>
            {/* TODO: founder's story and archive photographs, from the family */}
          </div>
        </div>
      </section>

      <section className="paper-2">
        <div className="wrap">
          <span className="label">Timeline</span>
          <h2>Fifty years, one address.</h2>
          <div className="timeline timeline-light">
            {timeline.map((t) => (
              <div className="tl" key={t.year}>
                <b>{t.year}</b>
                <span>{t.text}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section>
        <div className="wrap split split-rev">
          <div className="prose">
            <span className="label">The Family Today</span>
            <h2>Still run by the family.</h2>
            <p>
              Today the store is looked after by {site.owner} and the family, with the same promise it was founded on: honest
              advice, every rule followed, and care long after the sale.
            </p>
          </div>
          <div className="portraits">
            <figure>
              <Photo src="/images/singh-gun-house-sector-17-store-cabinets.webp" alt="Gun cabinets inside Singh Gun House, Sector 17, Chandigarh" caption="" sizes="(max-width: 980px) 100vw, 30vw" />
              <figcaption>
                <b>The gunroom today</b>
                <span>SCO 38-39, Sector 17-A</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section className="paper-3 bordered">
        <div className="wrap">
          <span className="label">Our Principles</span>
          <h2>What has not changed since 1975.</h2>
          <div className="svc svc-3">
            {principles.map((p, i) => (
              <div className="svc-item" key={p.title}>
                <span className="n">{String(i + 1).padStart(2, "0")}</span>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBand title="Come and see us in Sector 17." />
    </>
  );
}
