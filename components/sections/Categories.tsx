import { categories } from "@/lib/site";
import { Arrow, Photo, SectionHead } from "../ui";

export default function Categories() {
  return (
    <section id="gunroom">
      <div className="wrap">
        <SectionHead
          label="The Gunroom"
          title="What you will find in store."
          intro="Indian and imported makes, chosen with care. Every licensed item is sold only against a valid arms licence."
        />
        <div className="cats">
          {categories.map((c) => (
            // Category pages arrive in phase 2; links point to the Gunroom section for now.
            <a className="cat" href="#gunroom" key={c.slug}>
              <Photo caption="Store photograph" />
              <div className="cat-body">
                <span className="n">{c.n}</span>
                <h3>{c.name}</h3>
                <Arrow />
                <p>{c.text}</p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
