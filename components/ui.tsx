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
    return <img className={`photo photo-img ${className}`} src={src} alt={alt} loading="lazy" decoding="async" />;
  }
  return <div className={`photo${dark ? " on-dark" : ""} ${className}`} data-caption={caption} role="img" aria-label={caption} />;
}

/** Product photo slot: real image if available, otherwise a branded navy placeholder. */
export function ProductPhoto({ src, alt }: { src?: string; alt: string }) {
  if (src) return <Photo src={src} alt={alt} caption="" />;
  return (
    <div className="photo ph-brand" role="img" aria-label={`${alt}, photo coming soon`}>
      <svg viewBox="0 0 120 140" aria-hidden="true">
        <path d="M8,8 H112 V60 C112,99 89,121 60,133 C31,121 8,99 8,60 Z" fill="none" stroke="currentColor" strokeWidth="2" />
        <path d="M8,30 H112" stroke="currentColor" strokeWidth="2" />
      </svg>
      <span>Photo coming soon</span>
    </div>
  );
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
