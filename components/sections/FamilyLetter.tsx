import { letter, site } from "@/lib/site";
import { Photo } from "../ui";

export default function FamilyLetter() {
  return (
    <section className="letter">
      <div className="wrap letter-grid">
        <Photo caption={`Portrait, ${site.owner}`} />
        <div className="letter-text">
          <span className="label">A Letter from the Family</span>
          <p className="salute">Dear friends,</p>
          {letter.map((para) => (
            <p key={para.slice(0, 20)}>{para}</p>
          ))}
          <div className="sign">
            <b>{site.owner}</b>
            <span>
              {site.name}, {site.address.city}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
