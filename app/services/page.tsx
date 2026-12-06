import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd, graph, serviceNodes, webPage } from "@/lib/schema";
import { pageMeta, withPlace } from "@/lib/seo";
import { serviceSteps, services } from "@/lib/site";
import { CtaBand, PageHero } from "@/components/page";
import EnquiryForm from "@/components/EnquiryForm";
import { Photo } from "@/components/ui";

export const metadata: Metadata = pageMeta({
  title: "Firearm Servicing & Repairs in Chandigarh",
  description: "Firearm servicing, cleaning, repairs, valuation and safe custody at Singh Gun House, Sector 17, Chandigarh. Trusted by licence holders across the Tricity since 1975.",
  path: "/services/",
});

export default function ServicesPage() {
  return (
    <>
      <JsonLd data={graph(webPage({ path: "/services/", name: "Firearm Servicing & Repairs in Chandigarh", description: "Servicing, repairs, valuation and safe custody at Singh Gun House, Sector 17, Chandigarh." }), ...serviceNodes())} />
      <PageHero
        crumbs={[{ label: "Services" }]}
        label="Services"
        title={
          <>
            Expert care <em>for every firearm.</em>
          </>
        }
        intro="From routine cleaning to heirloom valuation, handled by people who have looked after Chandigarh's firearms for fifty years."
        aside={<Photo src="/images/sporting-rifles-bolt-actions-singh-gun-house.webp" alt="Sporting rifles in the rack at Singh Gun House, Sector 17, Chandigarh" caption="" className="ph-photo" sizes="(max-width: 980px) 100vw, 40vw" />}
      />

      <section className="pt-0">
        <div className="wrap">
          <div className="svc-rows">
            {services.map((s, i) => (
              <article className="svc-row" key={s.title}>
                <span className="n">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h2>{"href" in s && s.href ? <Link href={s.href}>{s.title}</Link> : s.title}</h2>
                  <p>
                    {s.text}
                    {"href" in s && s.href ? (
                      <>
                        {" "}
                        <Link className="textlink" href={s.href}>
                          Read more <span aria-hidden="true">&rarr;</span>
                        </Link>
                      </>
                    ) : null}
                  </p>
                </div>
                <ul>
                  {s.points.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="paper-2">
        <div className="wrap">
          <span className="label">How It Works</span>
          <h2>Three simple steps.</h2>
          <ol className="steps steps-3">
            {serviceSteps.map((s, i) => (
              <li className="step" key={s.title}>
                <span className="n">STEP {String(i + 1).padStart(2, "0")}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="book">
        <div className="wrap lic-grid">
          <div>
            <span className="label">Book a Service</span>
            <h2>Tell us what you need.</h2>
            <p className="intro">
              Share the firearm and the work you have in mind. We will reply on WhatsApp with timings. Please bring a copy of your
              valid licence when you drop it off.
            </p>
            <p className="more-note">
              Between services, see <Link href="/blog/caring-for-a-firearm-after-the-range/">caring for a firearm after the range</Link> and{" "}
              <Link href="/blog/winter-care-for-firearms-chandigarh/">winter care for firearms</Link>.
            </p>
          </div>
          <EnquiryForm dark={false} title="Book a service" intro="We reply by phone or email during store hours." defaultTopic="Servicing or repairs" />
        </div>
      </section>

      <CtaBand />
    </>
  );
}
