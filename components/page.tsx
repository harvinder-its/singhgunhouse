import Link from "next/link";
import type { ReactNode } from "react";
import { site, whatsappLink } from "@/lib/site";

type Crumb = { label: string; href?: string };

export function Crumbs({ items }: { items: Crumb[] }) {
  const all: Crumb[] = [{ label: "Home", href: "/" }, ...items];
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: all.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.label,
      ...(c.href ? { item: `${site.url}${c.href}` } : {}),
    })),
  };
  return (
    <nav className="crumbs" aria-label="Breadcrumb">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <ol>
        {all.map((c, i) => (
          <li key={c.label}>
            {c.href && i < all.length - 1 ? <Link href={c.href}>{c.label}</Link> : <span aria-current="page">{c.label}</span>}
          </li>
        ))}
      </ol>
    </nav>
  );
}

/** Inner page header. `dark` gives the navy treatment, `aside` fills the right column. */
export function PageHero({
  crumbs,
  label,
  title,
  intro,
  aside,
  dark,
  children,
}: {
  crumbs: Crumb[];
  label: string;
  title: ReactNode;
  intro?: ReactNode;
  aside?: ReactNode;
  dark?: boolean;
  children?: ReactNode;
}) {
  return (
    <section className={`page-hero${dark ? " dark" : ""}${aside ? " has-aside" : ""}`}>
      <div className="wrap">
        <Crumbs items={crumbs} />
        <div className="ph-grid">
          <div>
            <span className="label">{label}</span>
            <h1>{title}</h1>
            {intro && <p className="ph-intro">{intro}</p>}
            {children}
          </div>
          {aside && <div className="ph-aside">{aside}</div>}
        </div>
      </div>
    </section>
  );
}

/** Closing call to action used at the foot of inner pages. */
export function CtaBand({
  title = "Visit us in Sector 17.",
  text = `${site.hours.long}. Bring your arms licence and a photo ID for any purchase.`,
}: {
  title?: string;
  text?: string;
}) {
  return (
    <section className="cta-band dark">
      <div className="wrap cta-grid">
        <div>
          <span className="label">Singh Gun House</span>
          <h2>{title}</h2>
          <p className="intro">{text}</p>
        </div>
        <div className="actions">
          <a className="btn btn-brass" href={`tel:${site.phone.tel}`}>
            Call {site.phone.display}
          </a>
          <a className="btn btn-line" href={whatsappLink()} target="_blank" rel="noopener">
            WhatsApp
          </a>
          <Link className="btn btn-line" href="/visit/">
            Plan Your Visit
          </Link>
        </div>
      </div>
    </section>
  );
}

export function LicenceNotice({ children }: { children?: ReactNode }) {
  return (
    <p className="disclaim">
      {children ??
        "Firearms and ammunition are sold only in person at our store, to holders of a valid arms licence, as per the Arms Act, 1959 and the Arms Rules, 2016."}
    </p>
  );
}
