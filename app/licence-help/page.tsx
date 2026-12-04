import type { Metadata } from "next";
import { JsonLd, faqJson, graph, webPage } from "@/lib/schema";
import { pageMeta, withPlace } from "@/lib/seo";
import Link from "next/link";
import { guides, licenceFaqs, licensingOffice, site } from "@/lib/site";
import { PageHero } from "@/components/page";
import GuideFinder from "@/components/GuideFinder";
import { Arrow, SectionHead } from "@/components/ui";

export const metadata: Metadata = pageMeta({
  title: "Arms Licence Help in Chandigarh & the Tricity",
  description: "Arms licence guides for Chandigarh, Mohali and Panchkula: new licence, renewal, status check, Punjab and Haryana process, air gun rules and documents.",
  path: "/licence-help/",
});

export default function LicenceHelpPage() {
  return (
    <>
      <JsonLd data={graph(webPage({ type: "CollectionPage", path: "/licence-help/", name: "Arms Licence Help", description: "Plain-language arms licence guides for Chandigarh, Mohali and Panchkula." }), faqJson(licenceFaqs))} />
      <PageHero
        crumbs={[{ label: "Licence Help" }]}
        label="Licence Help Centre"
        title={
          <>
            Arms licences, <em>explained plainly.</em>
          </>
        }
        intro={`Clear guidance on applying, renewing and transferring an arms licence. ${licensingOffice}`}
      >
        <p className="disclaim">
          We offer guidance only. Arms licences are issued solely by the licensing authority, and every application is decided by
          them.
        </p>
      </PageHero>

      <section className="pt-0">
        <div className="wrap">
          <h2 className="sr-only">Licence guides</h2>
          <div className="guides">
            {guides.map((g, i) => (
              <Link className="guide" href={`/licence-help/${g.slug}/`} key={g.slug}>
                <span className="n">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h3>{g.title}</h3>
                  <p>{g.text}</p>
                </div>
                <Arrow />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="dark">
        <div className="wrap lic-grid">
          <div>
            <span className="label">Which Guide Do I Need?</span>
            <h2>Three quick questions.</h2>
            <p className="intro">Answer a few questions and we will point you to the right guide.</p>
          </div>
          <GuideFinder />
        </div>
      </section>

      <section>
        <div className="wrap faq-grid">
          <div>
            <span className="label">Licence FAQ</span>
            <h2>Common questions.</h2>
          </div>
          <div className="faq">
            {licenceFaqs.map((f, i) => (
              <details key={f.q} open={i === 0}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="licence">
        <div className="wrap reminder">
          <SectionHead label="Call for Guidance" title="Still unsure? Talk to us." />
          <div>
            <p className="intro">Call during store hours and we will explain what applies to you, in plain words.</p>
            <div className="actions" style={{ marginTop: 28 }}>
              <a className="btn btn-navy" href={`tel:${site.phone.tel}`}>
                Call {site.phone.display}
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
