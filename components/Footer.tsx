import Link from "next/link";
import Logo from "./Logo";
import { complianceLine, nav, site, whatsappLink } from "@/lib/site";
import { allPosts, fmtDate } from "@/lib/blog";

export default function Footer() {
  const latest = allPosts().slice(0, 3);
  return (
    <>
      <div className="note">
        <div className="wrap">
          <b>Please note</b>
          <span>
            {site.name} is a licensed arms dealer. {complianceLine}
          </span>
        </div>
      </div>
      <footer>
        <div className="wrap">
          <div className="foot">
            <div>
              <Logo variant="dark" />
              <p className="pa" lang="pa">
                {site.namePa}
              </p>
            </div>
            <div>
              <h2 className="foot-h">Visit</h2>
              <p>{site.address.line1}</p>
              <p>{site.address.landmark}</p>
              <p>
                {site.address.city} {site.address.pin}
              </p>
              <p>{site.hours.short}</p>
            </div>
            <div>
              <h2 className="foot-h">Explore</h2>
              {nav.map((n) => (
                <p key={n.href}>
                  <Link href={n.href}>{n.label}</Link>
                </p>
              ))}
              <p>
                <Link href="/blog/">News &amp; Guides</Link>
              </p>
            </div>
            <div className="foot-blog">
              <h2 className="foot-h">From the Journal</h2>
              {latest.map((p) => (
                <Link key={p.slug} href={`/blog/${p.slug}/`} className="fb-item">
                  <time dateTime={p.date}>{fmtDate(p.date)}</time>
                  <span>{p.title}</span>
                </Link>
              ))}
              <p className="fb-all">
                <Link href="/blog/">All news &amp; guides</Link>
              </p>
            </div>
            <div>
              <h2 className="foot-h">Contact</h2>
              <p>
                <a href={`tel:${site.phone.tel}`}>{site.phone.display}</a>
              </p>
              <p>
                <a href={`tel:${site.landline.tel}`}>{site.landline.display}</a>
              </p>
              <p>
                <a href={whatsappLink()} target="_blank" rel="noopener">
                  WhatsApp
                </a>
              </p>
              <p>
                <a href={site.mapsUrl} target="_blank" rel="noopener">
                  Directions
                </a>
              </p>
            </div>
          </div>
          <div className="copy">
            <span>
              &copy; {new Date().getFullYear()} {site.name}. All rights reserved.
            </span>
            <span>
              <Link href="/compliance/">Compliance</Link> &nbsp;·&nbsp; <Link href="/privacy-policy/">Privacy Policy</Link>{" "}
              &nbsp;·&nbsp; <Link href="/terms-of-use/">Terms of Use</Link>
            </span>
          </div>
        </div>
      </footer>
      <nav className="mbar" aria-label="Quick actions">
        <a href={`tel:${site.phone.tel}`}>Call</a>
        <a href={whatsappLink()} target="_blank" rel="noopener">
          WhatsApp
        </a>
        <a href={site.mapsUrl} target="_blank" rel="noopener">
          Directions
        </a>
      </nav>
    </>
  );
}
