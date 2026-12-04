/**
 * Blog authors. A post sets `author: <key>` in its front matter; the default is "team".
 * Add a named person only with their consent, and keep the bio factual.
 */
export type Author = {
  key: string;
  name: string;
  type: "Person" | "Organization";
  role: string;
  bio: string;
  url: string; // page about the author on this site
  slug?: string; // author page at /blog/author/<slug>/ (people only)
};

export const authors: Record<string, Author> = {
  basudev: {
    key: "basudev",
    name: "Basudev Singh",
    type: "Person",
    role: "Singh Gun House, Sector 17, Chandigarh",
    bio: "Basudev Singh writes the Singh Gun House journal: shooting sports news from Punjab and the Tricity, licence updates and practical care guides for licence holders. Singh Gun House has been a family-run licensed arms dealer at SCO 38-39, Sector 17-A, Chandigarh since 1975. News posts link to their original sources; guides are general information, not legal advice.",
    url: "/blog/author/basudev-singh/",
    slug: "basudev-singh",
  },
  team: {
    key: "team",
    name: "Singh Gun House Team",
    type: "Organization",
    role: "Licensed arms dealer, Sector 17, Chandigarh, since 1975",
    bio: "Written by the team at Singh Gun House, the family-run licensed arms and ammunition dealer at SCO 38-39, Sector 17-A, Chandigarh. We have advised licence holders across Chandigarh, Mohali and Panchkula since 1975. News posts link to their original sources; guides are general information, not legal advice.",
    url: "/our-story/",
  },
};

export const DEFAULT_AUTHOR = "basudev";
export const authorFor = (key?: string) => authors[key ?? DEFAULT_AUTHOR] ?? authors[DEFAULT_AUTHOR];
export const personAuthors = () => Object.values(authors).filter((a) => a.type === "Person" && a.slug);
export const authorBySlug = (slug: string) => personAuthors().find((a) => a.slug === slug);
