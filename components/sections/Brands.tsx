import { brands } from "@/lib/site";

export default function Brands() {
  return (
    <section className="brands">
      <div className="wrap brands-grid">
        <div>
          <span className="label">Brands We Carry</span>
          <h2>Trusted makers, Indian and imported.</h2>
        </div>
        <div className="plates">
          {brands.map((b, i) => (
            <div className="plate" key={i}>
              {b.logo ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={b.logo} alt={b.name} />
              ) : (
                b.name
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
