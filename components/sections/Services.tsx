import { services } from "@/lib/site";
import { SectionHead, TextLink } from "../ui";

export default function Services() {
  return (
    <section id="services">
      <div className="wrap">
        <SectionHead
          label="Services"
          title="Care for every firearm you own."
          intro="Expert hands for everyday upkeep and for pieces that have been in the family for years."
        />
        <div className="svc">
          {services.map((s, i) => (
            <div className="svc-item" key={s.title}>
              <span className="n">{String(i + 1).padStart(2, "0")}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </div>
          ))}
        </div>
        <p className="more">
          <TextLink href="/services/">All services</TextLink>
        </p>
      </div>
    </section>
  );
}
