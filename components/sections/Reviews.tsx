import { reviews, site } from "@/lib/site";
import { Photo, TextLink } from "../ui";

/**
 * Our Customers. Photos are used only with the customer's written consent.
 * Pose guidance for the shoot: at the counter or collecting paperwork; firearms cased
 * or held safely, never aimed or brandished.
 */
export default function Reviews() {
  const r = reviews[0];
  return (
    <section className="customers">
      <div className="wrap">
        <div className="split-head">
          <div>
            <span className="label">Our Customers</span>
            <h2>Generations of Chandigarh families</h2>
          </div>
          <div>
            <p>First licences, family heirlooms and lifelong customers. Here is what one of them shared on Google.</p>
            <p className="more">
              <TextLink href={site.mapsUrl} external>
                Read our Google reviews
              </TextLink>
            </p>
          </div>
        </div>
        <div className="mosaic">
          <Photo src="/images/singh-gun-house-storefront-sector-17-chandigarh.webp" alt="Singh Gun House storefront, Sector 17, Chandigarh" caption="" className="m1" sizes="(max-width: 980px) 50vw, 25vw" />
          <Photo src="/images/venom-x-pcp-air-pistol-box.webp" alt="Venom X PCP air pistol box at Singh Gun House" caption="" className="m2" sizes="(max-width: 980px) 50vw, 25vw" />
          <figure className="m-quote">
            <blockquote>&ldquo;{r.quote}&rdquo;</blockquote>
            <figcaption>{r.source}</figcaption>
          </figure>
          <Photo src="/images/singh-gun-house-sector-17-store-cabinets.webp" alt="Gun cabinets inside Singh Gun House" caption="" className="m3" sizes="(max-width: 980px) 50vw, 25vw" />
          <Photo src="/images/ammunition-cartridges-singh-gun-house.webp" alt="Cartridges on the counter at Singh Gun House" caption="" className="m4" sizes="(max-width: 980px) 50vw, 25vw" />
          <Photo src="/images/side-by-side-shotguns-rack-chandigarh.webp" alt="Side-by-side shotguns in the rack at Singh Gun House" caption="" className="m5" sizes="(max-width: 980px) 50vw, 25vw" />
        </div>
      </div>
    </section>
  );
}
