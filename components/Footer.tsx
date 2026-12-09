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
              <p className="foot-social">
                {site.social.map((x, i) => (
                  <span key={x.href}>
                    {i > 0 && " · "}
                    <a href={x.href} target="_blank" rel="noopener me">
                      {x.label}
                    </a>
                  </span>
                ))}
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
        <a href={`tel:${site.phone.tel}`} className="mb-call">
          <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.02-.24c1.12.37 2.33.57 3.57.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1.02l-2.2 2.2Z" />
          </svg>
          <span>
            <small>Call the store</small>
            {site.phone.display}
          </span>
        </a>
        <a href={site.mapsUrl} target="_blank" rel="noopener" className="mb-dir">
          <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M12 2a7 7 0 0 0-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 0 0-7-7Zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5Z" />
          </svg>
          Directions
        </a>
      </nav>
    </>
  );
}
