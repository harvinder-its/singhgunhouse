import type { Metadata } from "next";
import { site } from "./site";
import manifest from "./image-manifest.json";

/** Real file for a responsive image: /images/<name>.webp only exists as width variants. Picks the first >= 1000px. */
export function imageFile(src: string, min = 1000) {
  const key = src.match(/^\/images\/(.+)\.webp$/)?.[1];
  const m = key ? (manifest as Record<string, { widths: number[] }>)[key] : undefined;
  if (!key || !m) return src;
  const w = m.widths.find((x) => x >= min) ?? m.widths[m.widths.length - 1];
  return `/images/${key}-${w}.webp`;
}

const SUFFIX = " | Singh Gun House";
const OG_DEFAULT = { url: "/og-image.jpg", width: 1200, height: 630, alt: "Singh Gun House, licensed arms dealer in Sector 17, Chandigarh, since 1975" };

/** Trim a description to <= max chars at a word boundary (search snippets cut at ~160). */
export function clampDesc(text: string, max = 158) {
  if (text.length <= max) return text;
  const cut = text.slice(0, max - 1);
  return cut.slice(0, cut.lastIndexOf(" ")).replace(/[,;:.]$/, "") + ".";
}

/** Add a location line to a description when there is room for it. */
export function withPlace(text: string, place = " At Singh Gun House, Sector 17, Chandigarh.") {
  return text.length + place.length <= 158 ? text + place : text;
}

/**
 * Full page metadata in one place: title, description, canonical, Open Graph and Twitter,
 * so every page has its own og:url, og:title and og:description (child pages otherwise inherit the home page's).
 */
export function pageMeta(o: {
  title: string;
  description: string;
  path: string;
  image?: string;
  imageAlt?: string;
  type?: "website" | "article";
  absoluteTitle?: boolean;
  noindex?: boolean;
  published?: string;
  modified?: string;
}): Metadata {
  const full = o.absoluteTitle || (o.title + SUFFIX).length > 66 ? o.title : o.title + SUFFIX;
  const description = clampDesc(o.description);
  const images = o.image ? [{ url: o.image, alt: o.imageAlt ?? o.title }] : [OG_DEFAULT];
  return {
    title: { absolute: full },
    description,
    alternates: { canonical: o.path },
    ...(o.noindex ? { robots: { index: false, follow: true } } : {}),
    openGraph: {
      type: o.type ?? "website",
      url: o.path,
      title: full,
      description,
      siteName: site.name,
      locale: "en_IN",
      images,
      ...(o.type === "article" ? { publishedTime: o.published, modifiedTime: o.modified ?? o.published } : {}),
    },
    twitter: { card: "summary_large_image", title: full, description, images: images.map((i) => i.url) },
  };
}
