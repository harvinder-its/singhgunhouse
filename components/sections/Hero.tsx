import Link from "next/link";
import { categories, site } from "@/lib/site";
import { Photo } from "../ui";

const tiles = ["pistols-revolvers", "rifles", "shotguns", "air-guns"];

export default function Hero() {
  return (
    <section className="hero2">
      <div className="wrap">
        <div className="hero-banner">
          <Photo dark src="/images/store-cabinets-wide.jpg" alt="Wooden gun cabinets at Singh Gun House, Sector 17" caption="" className="hero-bg" />
          <div className="hero-shade" aria-hidden="true" />
          <div className="hero-content">
            <span className="label">Licensed Arms &amp; Ammunition Dealer · Since {site.founded}</span>
            <h1>
              A trusted name in Sector&nbsp;17, <em>for fifty years.</em>
            </h1>
            <p className="lede">Genuine products, honest advice and everything done by the book. Sales in store only, to valid licence holders.</p>
            <div className="actions">
              <Link className="btn btn-brass" href="/visit/">
                Plan Your Visit
              </Link>
              <a className="btn btn-line" href={`tel:${site.phone.tel}`}>
                Call {site.phone.display}
              </a>
            </div>
          </div>
        </div>
        <div className="tiles">
          {tiles.map((slug) => {
            const c = categories.find((x) => x.slug === slug)!;
            return (
              <Link className="tile" href={`/the-gunroom/${c.slug}/`} key={slug}>
                <Photo dark src={c.image} alt="" caption="Category photograph" />
                <span className="tile-shade" aria-hidden="true" />
                <span className="tile-label">{c.name}</span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
