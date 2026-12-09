import Link from "next/link";
import { preload } from "react-dom";
import manifest from "@/lib/image-manifest.json";
import { categories, site } from "@/lib/site";
import { Img, Photo } from "../ui";
import Logo from "../Logo";

const tiles = ["pistols-revolvers", "rifles", "shotguns", "air-guns"];

const HERO = "singh-gun-house-gunroom-interior";

export default function Hero() {
  const widths = (manifest as Record<string, { widths: number[] }>)[HERO].widths;
  // Let the browser fetch the LCP image as early as the HTML head is parsed
  preload(`/images/${HERO}-${widths[1]}.webp`, {
    as: "image",
    fetchPriority: "high",
    imageSrcSet: widths.map((w) => `/images/${HERO}-${w}.webp ${w}w`).join(", "),
    imageSizes: "100vw",
  });
  return (
    <>
      <section className="hero3">
        {/* Store cabinets, softened and graded so the type leads */}
        <Img className="hero3-bg" src="/images/singh-gun-house-gunroom-interior.webp" alt="" sizes="100vw" priority />
        <div className="hero3-shade" aria-hidden="true" />
        <div className="wrap hero3-grid">
          <div className="hero3-copy">
            <h1 className="has-kicker">
              <span className="label">Singh Gun House, Chandigarh &middot; Licensed Arms Dealer</span>{" "}
              A trusted name{" "}
              <br />
              in Sector&nbsp;17{" "}
              <em>since {site.founded}.</em>
            </h1>
            <p className="lede">
              Over fifty years of genuine products, honest advice and everything done by the book. Sales in store only, to valid
              licence holders.
            </p>
            <div className="actions">
              <Link className="btn btn-brass" href="/the-gunroom/">
                Explore the Gunroom
              </Link>
              <Link className="btn btn-line" href="/visit/">
                Plan Your Visit
              </Link>
            </div>
          </div>
          <aside className="hero3-seal" aria-label="About the store">
            <Logo variant="dark" iconOnly className="seal-icon" />
            <b>50+</b>
            <span className="seal-years">Years in Sector 17</span>
            <span className="seal-rule" aria-hidden="true" />
            <span className="seal-addr">
              {site.address.line1}
              <br />
              {site.address.landmark}, {site.address.city}
            </span>
          </aside>
        </div>
        <div className="wrap hero3-facts">
          <div>
            <b>Est. {site.founded}</b>
            <span>Family run since day one</span>
          </div>
          <div>
            <b>Licensed dealer</b>
            <span>Arms Act, 1959 · Arms Rules, 2016</span>
          </div>
          <div>
            <b>{site.hours.short.replace("Mon to Sat, ", "Mon to Sat · ")}</b>
            <span>
              <a href={`tel:${site.phone.tel}`}>{site.phone.display}</a>
            </span>
          </div>
        </div>
      </section>

      <section className="tiles-sec">
        <div className="wrap tiles">
          {tiles.map((slug) => {
            const c = categories.find((x) => x.slug === slug)!;
            return (
              <Link className="tile" href={`/the-gunroom/${c.slug}/`} key={slug}>
                <Photo dark src={c.image} alt="" caption="Category photograph" sizes="(max-width: 980px) 50vw, 25vw" />
                <span className="tile-shade" aria-hidden="true" />
                <span className="tile-label">
                  {c.name}
                  <span className="tile-arrow" aria-hidden="true">
                    &rarr;
                  </span>
                </span>
              </Link>
            );
          })}
        </div>
      </section>
    </>
  );
}
