import Link from "next/link";
import { products, whatsappLink } from "@/lib/site";
import { ProductPhoto } from "../ui";

export default function Featured() {
  return (
    <section className="featured2">
      <div className="wrap">
        <div className="center-head">
          <span className="label">The Gunroom</span>
          <h2>Featured pieces</h2>
        </div>
        <div className="ptiles">
          {products.map((p) => {
            const href = `/the-gunroom/product/${p.slug}/`;
            const licence = p.specs.find(([k]) => k === "Licence")?.[1];
            return (
              <article className="ptile" key={p.slug}>
                <Link href={href} className="ptile-img" tabIndex={-1} aria-hidden="true">
                  <ProductPhoto src={p.image} alt={p.name} sizes="(max-width: 980px) 50vw, 33vw" />
                  {p.inStock && <span className="badge">In store now</span>}
                  {p.representative && <span className="rep">Representative image</span>}
                </Link>
                <h3>
                  <Link href={href}>{p.name}</Link>
                </h3>
                <p className="ptile-spec">{p.specs.slice(0, 2).map(([, v]) => v).join(" · ")}</p>
                <p className="ptile-licence">Licence: {licence}</p>
                <a className="ptile-ask" href={whatsappLink(`Hello, I would like to know more about the ${p.name}.`)} target="_blank" rel="noopener">
                  Ask on WhatsApp <span aria-hidden="true">&rarr;</span>
                </a>
              </article>
            );
          })}
        </div>
        <div className="center-cta">
          <Link className="btn btn-navy" href="/the-gunroom/">
            View the Gunroom
          </Link>
          <p className="fine">Prices on request. Availability and specifications are confirmed in store.</p>
        </div>
      </div>
    </section>
  );
}
