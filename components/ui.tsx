import Link from "next/link";
import manifest from "@/lib/image-manifest.json";
import type { ReactNode } from "react";

type ManifestEntry = { w: number; h: number; widths: number[] };
const MANIFEST = manifest as Record<string, ManifestEntry>;

/**
 * Responsive image. For /images/<name>.webp it writes srcset from lib/image-manifest.json
 * (files are /images/<name>-<width>.webp), plus intrinsic width/height to prevent layout shift.
 */
export function Img({
  src,
  alt,
  className,
  sizes = "(max-width: 640px) 100vw, (max-width: 980px) 50vw, 33vw",
  priority,
}: {
  src: string;
  alt: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
}) {
  const key = src.match(/^\/images\/(.+)\.webp$/)?.[1];
  const m = key ? MANIFEST[key] : undefined;
  if (!key || !m) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img className={className} src={src} alt={alt} loading={priority ? "eager" : "lazy"} decoding="async" />;
  }
  const mid = m.widths[Math.min(1, m.widths.length - 1)];
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      className={className}
      src={`/images/${key}-${mid}.webp`}
      srcSet={m.widths.map((w) => `/images/${key}-${w}.webp ${w}w`).join(", ")}
      sizes={sizes}
      width={m.w}
      height={m.h}
      alt={alt}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : undefined}
      decoding={priority ? undefined : "async"}
    />
  );
}

/** Photo slot. Shows a labelled placeholder until a real image is supplied. */
export function Photo({
  src,
  alt = "",
  caption,
  dark,
  className = "",
  sizes,
  priority,
}: {
  src?: string;
  alt?: string;
  caption: string;
  dark?: boolean;
  className?: string;
  sizes?: string;
  priority?: boolean;
}) {
  if (src) return <Img src={src} alt={alt} className={`photo photo-img ${className}`} sizes={sizes} priority={priority} />;
  return <div className={`photo${dark ? " on-dark" : ""} ${className}`} data-caption={caption} role="img" aria-label={caption} />;
}

/** Product photo slot: real image if available, otherwise a branded navy placeholder. */
export function ProductPhoto({ src, alt, sizes }: { src?: string; alt: string; sizes?: string }) {
  if (src) return <Photo src={src} alt={alt} caption="" sizes={sizes} />;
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
