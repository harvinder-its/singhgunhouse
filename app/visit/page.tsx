import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd, graph, webPage } from "@/lib/schema";
import { pageMeta, withPlace } from "@/lib/seo";
import { site, visitTips, whatsappLink } from "@/lib/site";
import { Photo } from "@/components/ui";
import { PageHero } from "@/components/page";
import EnquiryForm from "@/components/EnquiryForm";

export const metadata: Metadata = pageMeta({
  title: "Visit Our Gun Shop in Sector 17, Chandigarh",
  description: "Visit Singh Gun House at SCO 38-39, Sector 17-A, near Jagat Theatre, Chandigarh. Easy to reach from Mohali and Panchkula. Open Monday to Saturday, 10 AM to 6 PM.",
  path: "/visit/",
});

export default function VisitPage() {
  const rows = [
    { k: "Address", v: <>{`${site.address.line1}, near Jagat Theatre, ${site.address.city} ${site.address.pin}`}</> },
    { k: "Hours", v: <>{site.hours.long}<br />{site.hours.closed}</> },
    {
      k: "Phone",
      v: (
        <>
          <a href={`tel:${site.phone.tel}`}>{site.phone.display}</a>
          <br />
          <a href={`tel:${site.landline.tel}`}>{site.landline.display}</a>
        </>
      ),
    },
    {
      k: "WhatsApp",
      v: (
        <a href={whatsappLink()} target="_blank" rel="noopener">
          Message us on WhatsApp
        </a>
      ),
    },
    ...visitTips.map((t) => ({ k: t.k, v: <>{t.v}</> })),
  ];

  return (
    <>
      <JsonLd data={graph(webPage({ type: "ContactPage", path: "/visit/", name: "Visit Singh Gun House", description: "Address, hours, directions and contact details for Singh Gun House, Sector 17-A, Chandigarh." }))} />
      <PageHero
        dark
        crumbs={[{ label: "Visit Us" }]}
        label="Visit the Store"
        title={
          <>
            Come and see us <em>in Sector&nbsp;17.</em>
          </>
        }
        intro="The same address since 1975. Drop in to talk, browse, or bring a firearm for servicing."
        aside={
          <figure className="facade facade-sm">
            <Photo src="/images/singh-gun-house-storefront-sector-17-chandigarh.webp" alt="Singh Gun House storefront at SCO 38-39, Sector 17-A, Chandigarh" caption="" className="facade-photo" sizes="(max-width: 980px) 100vw, 40vw" priority />
          </figure>
        }
      >
        <div className="actions" style={{ marginTop: 36 }}>
          <a className="btn btn-brass" href={site.mapsUrl} target="_blank" rel="noopener">
            Get Directions
          </a>
          <a className="btn btn-line" href={`tel:${site.phone.tel}`}>
            Call the Store
          </a>
        </div>
      </PageHero>

      <section>
        <div className="wrap visit-grid">
          <div>
            <span className="label">Store Details</span>
            <h2>Everything you need.</h2>
            <div className="vlist vlist-light">
              {rows.map((r) => (
                <div className="vrow" key={r.k}>
                  <span>{r.k}</span>
                  <div>{r.v}</div>
                </div>
              ))}
            </div>
          </div>
          <iframe className="map map-tall" title="Singh Gun House on Google Maps" loading="lazy" src={site.mapEmbed} referrerPolicy="strict-origin-when-cross-origin" allowFullScreen />
        </div>
      </section>

      <section className="paper-2">
        <div className="wrap">
          <span className="label">What to Bring</span>
          <h2>Have these ready.</h2>
          <div className="svc svc-3">
            <div className="svc-item">
              <span className="n">01</span>
              <h3>Arms licence</h3>
              <p>Your original, valid arms licence for any purchase of a firearm or ammunition.</p>
            </div>
            <div className="svc-item">
              <span className="n">02</span>
              <h3>Photo ID</h3>
              <p>A government photo ID that matches the name on your licence.</p>
            </div>
            <div className="svc-item">
              <span className="n">03</span>
              <h3>Documents</h3>
              <p>For servicing or custody, the firearm and a copy of your licence.</p>
            </div>
          </div>
          <p className="more-note">
            First time here? Read our guide to <Link href="/blog/planning-your-visit-to-our-sector-17-store/">planning your visit to the Sector 17 store</Link>.
          </p>
        </div>
      </section>

      <section className="dark">
        <div className="wrap lic-grid">
          <div>
            <span className="label">Enquiry</span>
            <h2>Planning a visit?</h2>
            <p className="intro">Tell us what you would like to see or discuss, and we will have it ready.</p>
          </div>
          <EnquiryForm />
        </div>
      </section>
    </>
  );
}
