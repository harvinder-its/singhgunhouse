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
};

export const authors: Record<string, Author> = {
  team: {
    key: "team",
    name: "Singh Gun House Team",
    type: "Organization",
    role: "Licensed arms dealer, Sector 17, Chandigarh, since 1975",
    bio: "Written by the team at Singh Gun House, the family-run licensed arms and ammunition dealer at SCO 38-39, Sector 17-A, Chandigarh. We have advised licence holders across Chandigarh, Mohali and Panchkula since 1975. News posts link to their original sources; guides are general information, not legal advice.",
    url: "/our-story/",
  },
};

export const authorFor = (key?: string) => authors[key ?? "team"] ?? authors.team;
