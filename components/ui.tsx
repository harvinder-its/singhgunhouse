import Link from "next/link";
import type { ReactNode } from "react";

/** Photo slot. Shows a labelled placeholder until a real image is supplied. */
export function Photo({
  src,
  alt = "",
  caption,
  dark,
  className = "",
}: {
  src?: string;
  alt?: string;
  caption: string;
  dark?: boolean;
  className?: string;
}) {
  if (src) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img className={`photo-img ${className}`} src={src} alt={alt} loading="lazy" />;
  }
  return <div className={`photo${dark ? " on-dark" : ""} ${className}`} data-caption={caption} role="img" aria-label={caption} />;
}

export function SectionHead({ label, title, intro }: { label: string; title: ReactNode; intro?: ReactNode }) {
  return (
    <div className="sec-head">
      <div>
        <span className="label">{label}</span>
        <h2>{title}</h2>
      </div>
      {intro && <p className="intro">{intro}</p>}
    </div>
  );
}

export function TextLink({ href, children, external }: { href: string; children: ReactNode; external?: boolean }) {
  const inner = (
    <>
      {children} <span aria-hidden="true">&rarr;</span>
    </>
  );
  if (href.startsWith("/"))
    return (
      <Link className="textlink" href={href}>
        {inner}
      </Link>
    );
  return (
    <a className="textlink" href={href} {...(external ? { target: "_blank", rel: "noopener" } : {})}>
      {inner}
    </a>
  );
}

export const Arrow = () => (
  <span className="arrow" aria-hidden="true">
    &rarr;
  </span>
);
