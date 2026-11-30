import Logo from "./Logo";
import { complianceLine, nav, site, whatsappLink } from "@/lib/site";

export default function Footer() {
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
              <Logo color="#D9BC84" />
              <p className="pa" lang="pa">
                {site.namePa}
              </p>
            </div>
            <div>
              <h4>Visit</h4>
              <p>{site.address.line1}</p>
              <p>{site.address.landmark}</p>
              <p>
                {site.address.city} {site.address.pin}
              </p>
              <p>{site.hours.short}</p>
            </div>
            <div>
              <h4>Explore</h4>
              {nav.slice(0, 4).map((n) => (
                <p key={n.href}>
                  <a href={n.href}>{n.label}</a>
                </p>
              ))}
              <p>
                <a href="#faq">FAQ</a>
              </p>
            </div>
            <div>
              <h4>Contact</h4>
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
            {/* Legal pages arrive with phase 1 inner pages */}
            <span>
              <a href="#">Compliance</a> &nbsp;·&nbsp; <a href="#">Privacy Policy</a> &nbsp;·&nbsp; <a href="#">Terms of Use</a>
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
