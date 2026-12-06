import { site } from "@/lib/site";

export const dynamic = "force-static";

// AI search and answer-engine crawlers are welcome: the site wants to be cited by them.
const AI_BOTS = [
  "Googlebot",
  "Bingbot",
  "Google-Extended",
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "ClaudeBot",
  "Claude-SearchBot",
  "Claude-User",
  "PerplexityBot",
  "Perplexity-User",
  "Applebot",
  "Applebot-Extended",
  "Meta-ExternalAgent",
  "DuckAssistBot",
];

/**
 * robots.txt with a Content-Signal line (contentsignals.org): search, AI answers (ai-input)
 * and AI training are all allowed, matching the crawler rules below.
 */
export function GET() {
  const body = [
    "# Singh Gun House, Sector 17, Chandigarh",
    "# Content signals: search=yes (search results), ai-input=yes (AI answers), ai-train=yes (model training)",
    "",
    ...AI_BOTS.map((b) => `User-Agent: ${b}`),
    "Allow: /",
    "",
    "User-Agent: *",
    "Content-Signal: search=yes, ai-input=yes, ai-train=yes",
    "Allow: /",
    "",
    `Sitemap: ${site.url}/sitemap.xml`,
    "",
  ].join("\n");
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
