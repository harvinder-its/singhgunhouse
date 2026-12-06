import { allPosts } from "@/lib/blog";
import { categories, guides, site } from "@/lib/site";

export const dynamic = "force-static";

/** Plain-text summary for AI assistants and answer engines (llms.txt convention). */
export function GET() {
  const u = site.url;
  const body = `# ${site.name}

> Licensed arms and ammunition dealer at SCO 38-39, Sector 17-A, near Taj Hotel, Chandigarh 160017, India. Family run since ${site.founded}. Serves Chandigarh, Mohali and Panchkula (the Tricity). Dealer Arms Licence No. ${site.licence.number} (${site.licence.form}), UIN ${site.licence.uin}, valid up to 31 December 2030, issued by the Chandigarh Administration.

- Sales happen in person at the store only, to holders of a valid arms licence, under the Arms Act, 1959 and Arms Rules, 2016. Nothing is sold online.
- Hours: Monday to Saturday, 10 AM to 6:30 PM. Closed Sunday.
- Phone: ${site.phone.display}. Landline: ${site.landline.display}.
- Services: firearm servicing and cleaning, repairs, valuation, safe custody, and plain-language arms licence guidance (licences are issued only by the licensing authority).

## Key pages
- [The Gunroom](${u}/the-gunroom/): ${categories.map((c) => c.name).join(", ")}
- [Services](${u}/services/)
- [Licence Help](${u}/licence-help/): ${guides.map((g) => g.title).join("; ")}
- [Visit](${u}/visit/)
- [Our Story](${u}/our-story/)
- [Compliance](${u}/compliance/)

- [Full reference for AI assistants](${u}/llms-full.txt)

## News & Guides
${allPosts()
  .slice(0, 20)
  .map((p) => `- [${p.title}](${u}/blog/${p.slug}/): ${p.description}`)
  .join("\n")}
`;
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
