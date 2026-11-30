import { products, whatsappLink } from "@/lib/site";
import { Photo, SectionHead } from "../ui";

export default function Featured() {
  return (
    <section className="featured">
      <div className="wrap">
        <SectionHead
          label="Featured in the Gunroom"
          title="A few pieces worth a closer look."
          intro="Ask us about availability and details. Prices are shared in store or on request."
        />
        <div className="products">
          {products.map((p) => (
            <article className="product" key={p.name}>
              <Photo caption="Product photograph" />
              <div className="product-body">
                <span className="kind">{p.kind}</span>
                <h3>{p.name}</h3>
                <dl className="specs">
                  {p.specs.map(([k, v]) => (
                    <div key={k}>
                      <dt>{k}</dt>
                      <dd>{v}</dd>
                    </div>
                  ))}
                </dl>
                <a
                  className="btn btn-ghost"
                  href={whatsappLink(`Hello, I would like to know more about the ${p.name}.`)}
                  target="_blank"
                  rel="noopener"
                >
                  Ask on WhatsApp
                </a>
              </div>
            </article>
          ))}
        </div>
        <p className="fine">
          Availability and specifications are confirmed in store. Firearms and ammunition are sold only in person, against a valid
          arms licence and as per the Arms Act, 1959 and the Arms Rules, 2016.
        </p>
      </div>
    </section>
  );
}
