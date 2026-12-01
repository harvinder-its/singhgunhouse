import Link from "next/link";
import { categories, collections } from "@/lib/site";
import { Photo } from "../ui";

/** Expanding photo panels. The hovered (or focused) panel opens; the first is open by default. */
export default function Collections() {
  return (
    <section className="coll-sec">
      <div className="wrap">
        <div className="center-head">
          <span className="label">Collections</span>
          <h2>Explore the Gunroom</h2>
        </div>
        <div className="coll">
          {collections.map((c, i) => (
            <Link className="panel" href={`/the-gunroom/${c.slug}/`} key={c.slug}>
              <Photo dark src={categories.find((x) => x.slug === c.slug)?.image} alt="" caption="Collection photograph" sizes="(max-width: 980px) 100vw, 50vw" />
              <span className="panel-shade" aria-hidden="true" />
              <span className="panel-n" aria-hidden="true">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="panel-body">
                <span className="label">Collection</span>
                <span className="panel-title">{c.title}</span>
                <span className="panel-text">{c.text}</span>
                <span className="panel-link">
                  Explore <span aria-hidden="true">&rarr;</span>
                </span>
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
