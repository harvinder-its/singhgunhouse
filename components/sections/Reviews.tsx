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
            <p>First licences, family heirlooms and lifelong customers. A few of the people who trust us, shared with their permission.</p>
            <p className="more">
              <TextLink href={site.mapsUrl} external>
                Read our Google reviews
              </TextLink>
            </p>
          </div>
        </div>
        <div className="mosaic">
          <Photo caption="Customer photograph" className="m1" />
          <Photo caption="Customer photograph" className="m2" />
          <figure className="m-quote">
            <blockquote>&ldquo;{r.quote}&rdquo;</blockquote>
            <figcaption>{r.source}</figcaption>
          </figure>
          <Photo caption="Customer photograph" className="m3" />
          <Photo caption="Customer photograph" className="m4" />
          <Photo caption="Customer photograph" className="m5" />
        </div>
      </div>
    </section>
  );
}
