import Link from "next/link";
import { type Product, whatsappLink } from "@/lib/site";
import { ProductPhoto } from "./ui";

export default function ProductCard({ p }: { p: Product }) {
  const href = `/the-gunroom/product/${p.slug}/`;
  return (
    <article className="product">
      <Link href={href} tabIndex={-1} aria-hidden="true">
        <ProductPhoto src={p.image} alt={p.name} />
        {p.representative && <span className="rep">Representative image</span>}
      </Link>
      <div className="product-body">
        <span className="kind">{p.kind}</span>
        <h3>
          <Link href={href}>{p.name}</Link>
        </h3>
        <dl className="specs">
          {p.specs.map(([k, v]) => (
            <div key={k}>
              <dt>{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>
        <a className="btn btn-ghost" href={whatsappLink(`Hello, I would like to know more about the ${p.name}.`)} target="_blank" rel="noopener">
          Ask on WhatsApp
        </a>
      </div>
    </article>
  );
}
