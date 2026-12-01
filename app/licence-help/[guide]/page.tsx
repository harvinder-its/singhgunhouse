import type { Metadata } from "next";
import { JsonLd, graph, webPage } from "@/lib/schema";
import { pageMeta, withPlace } from "@/lib/seo";
import Link from "next/link";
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
  return g ? pageMeta({ title: `${g.title}: Arms Licence Guide`, description: `${g.text} ${g.who} Guidance from Singh Gun House, Chandigarh.`, path: `/licence-help/${g.slug}/` }) : {};
}

export default async function GuidePage({ params }: Params) {
  const g = guideBySlug((await params).guide);
  if (!g) notFound();
  const others = guides.filter((x) => x.slug !== g.slug);

  return (
    <>
      <JsonLd data={graph(
        webPage({ path: `/licence-help/${g.slug}/`, name: g.title, description: g.text }),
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
