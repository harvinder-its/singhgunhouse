import { steps } from "@/lib/site";
import { SectionHead } from "../ui";

export default function BuyingSteps() {
  return (
    <section id="process">
      <div className="wrap">
        <SectionHead
          label="How Buying Works"
          title="A simple, lawful process."
          intro="No online sales. Every purchase is completed in person, with the right paperwork."
        />
        <ol className="steps">
          {steps.map((s, i) => (
            <li className="step" key={s.title}>
              <span className="n">STEP {String(i + 1).padStart(2, "0")}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
