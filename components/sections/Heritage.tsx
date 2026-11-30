import { timeline } from "@/lib/site";
import { Photo, TextLink } from "../ui";

export default function Heritage() {
  return (
    <section id="heritage" className="dark heritage">
      <div className="wrap heritage-grid">
        <Photo dark caption="Archive photograph, 1970s" />
        <div className="body">
          <span className="label">Our Heritage</span>
          <h2>The same address, the same values, since 1975.</h2>
          <p>
            Singh Gun House opened its doors at SCO 38-39 in Sector 17-A, in the heart of Le Corbusier&rsquo;s Chandigarh. Shooters,
            collectors and licence holders from across the tricity have come to us ever since.
          </p>
          <p>
            Some of our customers first visited as children with their parents. Today they bring their own families. That trust is
            what we work to keep, one honest conversation at a time.
          </p>
          <div className="timeline">
            {timeline.map((t) => (
              <div className="tl" key={t.year}>
                <b>{t.year}</b>
                <span>{t.text}</span>
              </div>
            ))}
          </div>
          <p className="more">
            <TextLink href="/our-story/">Read our story</TextLink>
          </p>
        </div>
      </div>
    </section>
  );
}
