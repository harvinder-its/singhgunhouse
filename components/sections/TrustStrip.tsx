import { trust } from "@/lib/site";

export default function TrustStrip() {
  return (
    <div className="strip">
      <div className="wrap strip-grid">
        {trust.map((t) => (
          <div className="strip-item" key={t.title}>
            <b>{t.title}</b>
            <span>
              {t.href ? (
                <a href={t.href} target="_blank" rel="noopener">
                  {t.text}
                </a>
              ) : (
                t.text
              )}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
