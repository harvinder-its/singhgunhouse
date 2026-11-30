import Link from "next/link";
import { guides } from "@/lib/site";
import { Arrow } from "../ui";

export default function LicenceHelp() {
  return (
    <section id="licence" className="licence">
      <div className="wrap lic-grid">
        <div>
          <span className="label">Licence Help</span>
          <h2>Arms licence questions, answered plainly.</h2>
          <p className="intro">
            Applying, renewing or transferring a licence can feel complicated. Our guides explain each step and the documents you
            will need.
          </p>
          <p className="disclaim">
            We offer guidance only. Arms licences are issued solely by the licensing authority, and every application is decided by
            them.
          </p>
        </div>
        <div className="guides">
          {guides.slice(0, 4).map((g, i) => (
            <Link className="guide" href={`/licence-help/${g.slug}/`} key={g.slug}>
              <span className="n">{String(i + 1).padStart(2, "0")}</span>
              <div>
                <h3>{g.title}</h3>
                <p>{g.text}</p>
              </div>
              <Arrow />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
