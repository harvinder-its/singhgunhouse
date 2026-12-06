import Link from "next/link";
import { services } from "@/lib/site";
import { IconCustody, IconRepairs, IconServicing, IconValuation } from "../Icons";

const icons = [IconServicing, IconRepairs, IconValuation, IconCustody];

export default function Services() {
  return (
    <section id="services" className="svc2">
      <div className="wrap">
        <div className="split-head">
          <div>
            <span className="label">Services</span>
            <h2>Your licensed dealer for every need</h2>
          </div>
          <div>
            <p>
              Beyond the Gunroom, we look after the firearms you already own. Servicing, repairs, honest valuation and secure
              custody, handled with the same care for fifty years. We also <Link href="/services/air-gun-servicing/">service air guns</Link>.
            </p>
            <p>Please bring a copy of your valid licence with any firearm you drop off.</p>
          </div>
        </div>
        <div className="icon-row">
          {services.filter((s) => !("href" in s)).map((s, i) => {
            const Icon = icons[i];
            return (
              <Link className="icon-item" href="/services/" key={s.title}>
                <span className="icon">
                  <Icon />
                </span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
                <span className="arrow" aria-hidden="true">
                  &rarr;
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
