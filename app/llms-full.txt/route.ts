import { allPosts } from "@/lib/blog";
import { faqs, guides, licenceFaqs, services, site } from "@/lib/site";

export const dynamic = "force-static";

const strip = (html: string) =>
  html
    .replace(/<h2[^>]*>/g, "\n### ")
    .replace(/<li>/g, "\n- ")
    .replace(/<a [^>]*href="([^"]+)"[^>]*>(.*?)<\/a>/g, "$2 ($1)")
    .replace(/<[^>]+>/g, "")
    .replace(/&amp;/g, "&")
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/\n{3,}/g, "\n\n")
    .trim();

/** Full-text companion to llms.txt: the facts, guides, FAQs and articles in plain Markdown. */
export function GET() {
  const u = site.url;
  const parts = [
    `# ${site.name}: full reference`,
    `${site.name} (${site.namePa}) is a licensed arms and ammunition dealer at ${site.address.line1}, ${site.address.landmark}, ${site.address.city} ${site.address.pin}, India, run by the same family since ${site.founded}. It serves Chandigarh, Mohali and Panchkula. Owner: ${site.owner}. Phone ${site.phone.display}, landline ${site.landline.display}. Open Monday to Saturday, 10 AM to 6:30 PM; closed Sunday. All firearm and ammunition sales happen in person at the store, only to holders of a valid arms licence, under the Arms Act, 1959 and the Arms Rules, 2016. Nothing is sold online. Website: ${u}`,
    `## Services`,
    services.map((s) => `- **${s.title}:** ${s.text} (${s.points.join("; ")})`).join("\n"),
    `## Frequently asked questions`,
    [...faqs, ...licenceFaqs].map((f) => `**${f.q}**\n${f.a}`).join("\n\n"),
    `## Arms licence guides (general information, not legal advice)`,
    guides
      .map(
        (g) =>
          `### ${g.title}\n${g.text} ${g.who}\nSteps:\n${g.steps.map((s, i) => `${i + 1}. ${s}`).join("\n")}\nDocuments: ${g.documents.join("; ")}.\nSource: ${u}/licence-help/${g.slug}/`,
      )
      .join("\n\n"),
    `## Articles`,
    allPosts()
      .map(
        (p) =>
          `### ${p.title}\nPublished ${p.date} · ${p.category} · ${u}/blog/${p.slug}/\n${p.takeaways.length ? `In short: ${p.takeaways.join(" ")}\n` : ""}\n${strip(p.html)}${p.faq.length ? `\n\nQuestions:\n${p.faq.map((f) => `- ${f.q} ${f.a}`).join("\n")}` : ""}`,
      )
      .join("\n\n---\n\n"),
  ];
  return new Response(parts.join("\n\n") + "\n", { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
