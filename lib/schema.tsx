import { faqs, services, site } from "./site";

/** Stable @ids so every page's structured data points at the same business entity (helps AI/answer engines). */
export const STORE_ID = `${site.url}/#store`;
export const WEBSITE_ID = `${site.url}/#website`;

export type QA = { q: string; a: string };

export const faqJson = (list: readonly QA[]) => ({
  "@type": "FAQPage",
  mainEntity: list.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
});

/** Generic WebPage node tied to the site and the store. */
export function webPage(o: { type?: string; path: string; name: string; description: string; extra?: Record<string, unknown> }) {
  return {
    "@type": o.type ?? "WebPage",
    "@id": `${site.url}${o.path}#webpage`,
    url: `${site.url}${o.path}`,
    name: o.name,
    description: o.description,
    inLanguage: "en-IN",
    isPartOf: { "@id": WEBSITE_ID },
    about: { "@id": STORE_ID },
    ...o.extra,
  };
}

export const graph = (...nodes: object[]) => ({ "@context": "https://schema.org", "@graph": nodes });

export const serviceNodes = () =>
  services.map((s) => ({
    "@type": "Service",
    name: s.title,
    description: s.text,
    serviceType: s.title,
    ...("href" in s && s.href ? { url: `${site.url}${s.href}` } : {}),
    provider: { "@id": STORE_ID },
    areaServed: ["Chandigarh", "Mohali", "Panchkula"].map((name) => ({ "@type": "City", name })),
  }));

export const homeFaq = () => faqJson(faqs);

/** Render JSON-LD. */
export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}
