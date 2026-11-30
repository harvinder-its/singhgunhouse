import Link from "next/link";
import { complianceFacts, site } from "@/lib/site";

export default function Compliance() {
  return (
    <section className="dark reg">
      <div className="wrap reg-grid">
        <div>
          <span className="label">Regulatory Compliance</span>
          <h2>Licensed. Lawful. By the book.</h2>
          <p className="intro">How we sell, and what we ask of every buyer.</p>
          <p className="more">
            <Link className="textlink" href="/compliance/">
              Read our compliance policy <span aria-hidden="true">&rarr;</span>
            </Link>
          </p>
        </div>
        <dl className="reg-list">
          {site.dealerLicence && (
            <div>
              <dt>Dealer licence</dt>
              <dd>{site.dealerLicence}</dd>
            </div>
          )}
          {complianceFacts.map((f) => (
            <div key={f.k}>
              <dt>{f.k}</dt>
              <dd>{f.v}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
