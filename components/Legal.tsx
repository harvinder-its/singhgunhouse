import type { ReactNode } from "react";
import { PageHero } from "./page";

export const legalUpdated = "30 November 2026";

export default function Legal({ title, intro, children }: { title: string; intro: string; children: ReactNode }) {
  return (
    <>
      <PageHero crumbs={[{ label: title }]} label="Legal" title={title} intro={intro}>
        <p className="updated">Last updated {legalUpdated}</p>
      </PageHero>
      <section className="pt-0">
        <div className="wrap">
          <article className="prose legal">{children}</article>
        </div>
      </section>
    </>
  );
}
