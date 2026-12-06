import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd, STORE_ID, faqJson, graph, webPage } from "@/lib/schema";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";
import { CtaBand, PageHero } from "@/components/page";
import EnquiryForm from "@/components/EnquiryForm";
import { Photo } from "@/components/ui";

const PATH = "/services/air-gun-servicing/";
const TITLE = "Air Gun Servicing & Repair in Chandigarh";
const DESC =
  "Air rifle and air pistol servicing and repair at Singh Gun House, Sector 17, Chandigarh: spring, CO2 and PCP models, for shooters across Mohali and Panchkula.";

const checks = [
  { h: "Check-up", p: "We inspect the air gun, test it and tell you what it needs before any work starts." },
  { h: "Clean and lubricate", p: "Barrel, action and moving parts cleaned and lubricated with the right products for air guns." },
  { h: "Seals and power", p: "Seals and O-rings checked for leaks, and power checked against the model's rating." },
  { h: "Repairs", p: "Worn or broken parts replaced where parts are available. We tell you first if a part has to be ordered." },
];

const types = [
  { h: "Spring and gas-ram air rifles", p: "Break barrel and underlever rifles that lose power, twang or feel rough when cocking." },
  { h: "CO2 air pistols and rifles", p: "Models that leak gas, lose pressure quickly or will not pierce a new cylinder." },
  { h: "PCP air rifles and pistols", p: "Pre-charged models with leaks, pressure drops or inconsistent shots." },
];

const faqs = [
  { q: "Do you service air guns in Chandigarh?", a: "Yes. We service and repair air rifles and air pistols at our store at SCO 38-39, Sector 17-A, Chandigarh." },
  { q: "Which air guns do you work on?", a: "Spring and gas-ram air rifles, CO2 air pistols and rifles, and PCP air rifles and pistols." },
  { q: "How long does air gun servicing take?", a: "It depends on the model and on whether parts are needed. We give you a time when we check the air gun." },
  { q: "Do I need a licence to bring in an air gun for service?", a: "Not for air guns up to 20 joules and .177 bore. For a more powerful or larger-bore model that is held on a licence, bring a copy of the licence." },
  { q: "My air rifle has lost power. Can it be fixed?", a: "Often, yes. Loss of power usually comes from worn seals, a tired spring or a leak. We check it and tell you what it needs." },
];

export const metadata: Metadata = pageMeta({ title: TITLE, description: DESC, path: PATH });

export default function AirGunServicingPage() {
  return (
    <>
      <JsonLd
        data={graph(
          webPage({ path: PATH, name: TITLE, description: DESC }),
          {
            "@type": "Service",
            "@id": `${site.url}${PATH}#service`,
            name: "Air Gun Servicing & Repair",
            serviceType: "Air gun servicing and repair",
            description: DESC,
            url: `${site.url}${PATH}`,
            provider: { "@id": STORE_ID },
            areaServed: ["Chandigarh", "Mohali", "Panchkula"].map((name) => ({ "@type": "City", name })),
          },
          faqJson(faqs),
        )}
      />
      <PageHero
        crumbs={[{ label: "Services", href: "/services/" }, { label: "Air Gun Servicing" }]}
        label="Services"
        title={
          <>
            Air gun servicing <em>in Chandigarh.</em>
          </>
        }
        intro="Air rifles and air pistols serviced and repaired at our Sector 17 store, for shooters across Chandigarh, Mohali and Panchkula."
        aside={<Photo src="/images/pcp-air-rifle-air-pistol-chandigarh.webp" alt="PCP air rifle and air pistol at Singh Gun House, Sector 17, Chandigarh" caption="" className="ph-photo" sizes="(max-width: 980px) 100vw, 40vw" />}
      />

      <section className="pt-0">
        <div className="wrap">
          <div className="prose guide-body">
            <p className="guide-lead">
              An air gun that is cleaned and serviced shoots more consistently and lasts longer. {site.name} services and repairs
              spring, CO2 and PCP air rifles and air pistols at {site.address.line1}, {site.address.city}. Bring it in, we check it
              and tell you what it needs before any work starts.
            </p>
          </div>
          <div className="svc svc-4">
            {checks.map((c, i) => (
              <div className="svc-item" key={c.h}>
                <span className="n">{String(i + 1).padStart(2, "0")}</span>
                <h2 className="svc-h">{c.h}</h2>
                <p>{c.p}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="paper-2">
        <div className="wrap lic-grid">
          <div>
            <span className="label">What We Work On</span>
            <h2>Air guns we service.</h2>
          </div>
          <div className="svc-list">
            {types.map((t) => (
              <div key={t.h} className="svc-list-item">
                <h3>{t.h}</h3>
                <p>{t.p}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section>
        <div className="wrap lic-grid">
          <div>
            <span className="label">Questions</span>
            <h2>Common questions.</h2>
            <div className="cat-reading">
              <p className="label">Further reading</p>
              <ul>
                <li>
                  <Link href="/licence-help/air-gun-licence-rules/">Air gun licence rules in India</Link>
                </li>
                <li>
                  <Link href="/the-gunroom/air-guns/">Air rifles and air pistols in store</Link>
                </li>
                <li>
                  <Link href="/blog/mohali-phase-6-shooting-range-tricity-hub-2026/">Mohali&apos;s Phase 6 shooting range</Link>
                </li>
                <li>
                  <Link href="/services/">All our services</Link>
                </li>
              </ul>
            </div>
          </div>
          <div className="faq">
            {faqs.map((f, i) => (
              <details key={f.q} open={i === 0}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section id="book" className="paper-3 bordered">
        <div className="wrap lic-grid">
          <div>
            <span className="label">Book a Service</span>
            <h2>Tell us about your air gun.</h2>
            <p className="intro">Share the make, model and the problem. We reply by phone or email during store hours.</p>
          </div>
          <EnquiryForm dark={false} title="Book air gun servicing" intro="We reply by phone or email during store hours." defaultTopic="Servicing or repairs" />
        </div>
      </section>

      <CtaBand />
    </>
  );
}
