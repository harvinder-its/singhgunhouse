import Link from "next/link";
import Storefront from "../Storefront";
import { site } from "@/lib/site";

export default function Hero() {
  return (
    <section className="hero">
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <span className="label">Licensed Arms &amp; Ammunition Dealer</span>
          <h1>
            Fifty years in Sector&nbsp;17, <em>since {site.founded}.</em>
          </h1>
          <p className="lede">
            A family-run store trusted across the tricity for genuine products, honest advice and doing everything by the book.
          </p>
          <div className="actions">
            <Link className="btn btn-navy" href="/visit/">
              Plan Your Visit
            </Link>
            <a className="btn btn-ghost" href={`tel:${site.phone.tel}`}>
              Call {site.phone.display}
            </a>
          </div>
          <p className="hero-note">Sales are made in person at our store, only to holders of a valid arms licence.</p>
        </div>
        <figure className="facade">
          <Storefront />
          <figcaption className="facade-cap">
            <span>{site.address.line1}</span>
            <span className="pa" lang="pa">
              {site.namePa}
            </span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
