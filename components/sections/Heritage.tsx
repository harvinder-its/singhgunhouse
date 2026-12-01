import Link from "next/link";
import { site, timeline } from "@/lib/site";
import { Photo } from "../ui";

export default function Heritage() {
  return (
    <section id="heritage" className="intro2">
      <div className="wrap intro-grid">
        <Photo src="/images/singh-gun-house-sector-17-store-cabinets.webp" alt="Inside Singh Gun House: gun cabinets and accessory shelves" caption="" className="intro-photo" sizes="(max-width: 980px) 100vw, 50vw" />
        <div className="intro-body">
          <span className="label">Welcome to {site.name}</span>
          <h2>Fifty years of trust, at the same address since {site.founded}</h2>
          <p>
            We opened at SCO 38-39, Sector 17-A, in the heart of Le Corbusier&rsquo;s Chandigarh. Shooters, collectors and licence
            holders from across the tricity have come to us ever since, and many now bring their own children.
          </p>
          <div className="mini-tl">
            {timeline.map((t) => (
              <div key={t.year}>
                <b>{t.year}</b>
                <span>{t.text}</span>
              </div>
            ))}
          </div>
          <Link className="btn btn-navy" href="/our-story/">
            Read Our Story
          </Link>
        </div>
      </div>
    </section>
  );
}
