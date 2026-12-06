import type { Metadata } from "next";
import { JsonLd, faqJson, graph, webPage } from "@/lib/schema";
import { pageMeta, withPlace } from "@/lib/seo";
import Link from "next/link";
import { Fragment } from "react";
import { notFound } from "next/navigation";
import { guideBySlug, guides, guidesUpdated, site } from "@/lib/site";
import { PageHero } from "@/components/page";
import { Arrow } from "@/components/ui";

type Params = { params: Promise<{ guide: string }> };

export function generateStaticParams() {
  return guides.map((g) => ({ guide: g.slug }));
}
export const dynamicParams = false;

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const g = guideBySlug((await params).guide);
  if (!g) return {};
  return pageMeta({
    title: g.seoTitle ?? `${g.title}: Arms Licence Guide`,
    description: g.description ?? `${g.text} ${g.who} Guidance from Singh Gun House, Chandigarh.`,
    path: `/licence-help/${g.slug}/`,
  });
}

export default async function GuidePage({ params }: Params) {
  const g = guideBySlug((await params).guide);
  if (!g) notFound();
  const others = guides.filter((x) => x.slug !== g.slug);

  return (
    <>
      <JsonLd data={graph(
        webPage({ path: `/licence-help/${g.slug}/`, name: g.seoTitle ?? g.title, description: g.description ?? g.text }),
        ...(g.faqs?.length ? [faqJson(g.faqs)] : []),
        {
          "@type": "HowTo",
          name: g.title,
          description: `${g.text} ${g.who}`,
          inLanguage: "en-IN",
          supply: g.documents.map((d) => ({ "@type": "HowToSupply", name: d })),
          step: g.steps.map((t, i) => ({ "@type": "HowToStep", position: i + 1, text: t })),
          dateModified: new Date(`${guidesUpdated} 12:00 UTC`).toISOString().slice(0, 10),
        },
      )} />
      <PageHero
        crumbs={[{ label: "Licence Help", href: "/licence-help/" }, { label: g.title }]}
        label="Licence Guide"
        title={g.title}
        intro={g.text}
      >
        <p className="updated">Last updated {guidesUpdated}</p>
      </PageHero>

      <section className="pt-0">
        <div className="wrap guide-grid">
          <article className="prose guide-body">
            {g.lead && <p className="guide-lead">{g.lead}</p>}
            <h2>Who this is for</h2>
            <p>{g.who}</p>

            <h2>Step by step</h2>
            <ol className="numbered">
              {g.steps.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ol>

            <h2>Documents needed</h2>
            <ul className="checklist">
              {g.documents.map((d) => (
                <li key={d}>{d}</li>
              ))}
            </ul>
            <p className="note-sm">
              Requirements can change and the licensing authority may ask for more. Please confirm with them before you apply.
            </p>

            {g.sections?.map((sec) => (
              <Fragment key={sec.h}>
                <h2>{sec.h}</h2>
                {sec.p.map((t) => (
                  <p key={t}>{t}</p>
                ))}
              </Fragment>
            ))}

            {g.links?.length ? (
              <>
                <h2>Official portals</h2>
                <ul className="official-links">
                  {g.links.map((l) => (
                    <li key={l.href}>
                      <a href={l.href} target="_blank" rel="noopener noreferrer">
                        {l.label}
                      </a>
                      <span>{l.note}</span>
                    </li>
                  ))}
                </ul>
                <p className="note-sm">These are government websites. We are not connected to them and cannot act on any application.</p>
              </>
            ) : null}

            {g.reading?.length ? (
              <>
                <h2>Further reading</h2>
                <ul className="official-links">
                  {g.reading.map((r) => (
                    <li key={r.href}>
                      <Link href={r.href}>{r.label}</Link>
                    </li>
                  ))}
                </ul>
              </>
            ) : null}

            {g.faqs?.length ? (
              <div className="faq guide-faq">
                <h2>Common questions</h2>
                {g.faqs.map((f, i) => (
                  <details key={f.q} open={i === 0}>
                    <summary>{f.q}</summary>
                    <p>{f.a}</p>
                  </details>
                ))}
              </div>
            ) : null}

            <p>
              Related: <Link href="/licence-help/">all licence guides</Link>, <Link href="/the-gunroom/">the Gunroom</Link> and{" "}
              <Link href="/visit/">visiting our Sector 17 store</Link>.
            </p>
          </article>

          <aside className="guide-side">
            <div className="help-card">
              <span className="label">How We Can Help</span>
              <p>{g.help}</p>
              <a className="btn btn-brass" href={`tel:${site.phone.tel}`}>
                Call {site.phone.display}
              </a>
              <p className="disclaim-dark">We offer guidance only. Licences are issued solely by the licensing authority.</p>
            </div>
            <nav className="side-guides" aria-label="Other guides">
              <span className="label">Other Guides</span>
              {others.map((o) => (
                <Link key={o.slug} href={`/licence-help/${o.slug}/`}>
                  <span>{o.title}</span>
                  <Arrow />
                </Link>
              ))}
            </nav>
          </aside>
        </div>
      </section>
    </>
  );
}
