import { site } from "@/lib/site";
import EnquiryForm from "../EnquiryForm";

export default function Visit() {
  const rows = [
    { k: "Address", v: <>{`${site.address.line1}, near Jagat Theatre, ${site.address.city} ${site.address.pin}`}</> },
    { k: "Hours", v: <>{site.hours.long}<br />{site.hours.closed}</> },
    {
      k: "Phone",
      v: (
        <>
          <a href={`tel:${site.phone.tel}`}>{site.phone.display}</a>
          <br />
          <a href={`tel:${site.landline.tel}`}>{site.landline.display}</a>
        </>
      ),
    },
    { k: "Bring", v: <>Your arms licence and a photo ID for any purchase</> },
  ];
  return (
    <section id="visit" className="dark">
      <div className="wrap">
        <div className="visit-grid">
          <div>
            <span className="label">Visit the Store</span>
            <h2>Come and see us in Sector&nbsp;17.</h2>
            <div className="vlist">
              {rows.map((r) => (
                <div className="vrow" key={r.k}>
                  <span>{r.k}</span>
                  <div>{r.v}</div>
                </div>
              ))}
            </div>
            <div className="actions">
              <a className="btn btn-brass" href={site.mapsUrl} target="_blank" rel="noopener">
                Get Directions
              </a>
              <a className="btn btn-line" href={`tel:${site.phone.tel}`}>
                Call the Store
              </a>
            </div>
          </div>
          <EnquiryForm />
        </div>
        <div className="map-wrap">
          <iframe className="map" title="Singh Gun House on Google Maps" loading="lazy" src={site.mapEmbed} referrerPolicy="strict-origin-when-cross-origin" allowFullScreen />
        </div>
      </div>
    </section>
  );
}
