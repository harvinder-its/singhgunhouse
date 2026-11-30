import { products } from "@/lib/site";
import ProductCard from "../ProductCard";
import { SectionHead } from "../ui";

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
            <ProductCard p={p} key={p.slug} />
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
