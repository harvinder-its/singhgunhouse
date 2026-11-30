import { reviews, site } from "@/lib/site";
import { TextLink } from "../ui";

export default function Reviews() {
  const r = reviews[0];
  return (
    <section className="reviews">
      <div className="wrap">
        <span className="label">What Our Customers Say</span>
        <figure>
          <blockquote className="big-quote">{r.quote}</blockquote>
          <figcaption>{r.source}</figcaption>
        </figure>
        <TextLink href={site.mapsUrl} external>
          Read all reviews on Google
        </TextLink>
      </div>
    </section>
  );
}
