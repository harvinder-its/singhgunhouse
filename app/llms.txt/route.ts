import { allPosts } from "@/lib/blog";
import { categories, guides, site } from "@/lib/site";

export const dynamic = "force-static";

/** Plain-text summary for AI assistants and answer engines (llms.txt convention: llmstxt.org). */
export function GET() {
  const u = site.url;
  const body = `# ${site.name}

> Licensed arms and ammunition dealer in Sector 17, Chandigarh, India, since ${site.founded}. Sells in store only to valid licence holders and serves the Tricity.

## Key Facts
- Business: licensed arms and ammunition dealer (firearms, air guns, ammunition, accessories)
- Founded: ${site.founded}, Sector 17, Chandigarh. Owner: ${site.owner}
- Dealer Arms Licence No. ${site.licence.number} (${site.licence.form}), UIN ${site.licence.uin}, valid up to 31 December 2030, issued by the Additional Secretary (Home), Chandigarh Administration
- Law: Arms Act, 1959 and Arms Rules, 2016. Sales in person only, to holders of a valid arms licence with the matching bore. No online sales
- Area served: Chandigarh, Mohali (SAS Nagar) and Panchkula
- Hours: Monday to Saturday, 10 AM to 6 PM. Closed Sunday
- Services: firearm servicing and cleaning, repairs, air gun servicing (spring, CO2, PCP), valuation, safe custody, licence guidance
- Licences are issued only by the licensing authority; Singh Gun House gives general guidance, not legal advice

## Contact
- Website: ${u}/
- Address: SCO 38-39, Sector 17-A, near Jagat Theatre, Chandigarh 160017, India
- Phone: ${site.phone.display}
- Landline: ${site.landline.display}
- Email: ${site.email}
- Official profiles: ${site.social.map((x) => `${x.label} ${x.href}`).join(", ")}

## Main Pages
- [Home](${u}/): Overview of Singh Gun House, a licensed arms dealer in Sector 17, Chandigarh, with services, compliance and visiting details.
- [The Gunroom](${u}/the-gunroom/): Firearms and air guns in store by category: ${categories.map((c) => c.name).join(", ")}.
- [Services](${u}/services/): Firearm servicing, cleaning, repairs, valuation and safe custody for licence holders in Chandigarh, Mohali and Panchkula.
- [Air Gun Servicing](${u}/services/air-gun-servicing/): Servicing and repair of spring, CO2 and PCP air rifles and air pistols at the Sector 17 store.
- [Visit](${u}/visit/): Address, hours, directions, parking and what to bring when visiting the store.
- [Compliance](${u}/compliance/): Dealer licence details and how sales are made lawfully under the Arms Act, 1959 and Arms Rules, 2016.

## Licence Guides
${guides.map((g) => `- [${g.seoTitle ?? g.title}](${u}/licence-help/${g.slug}/): ${g.description ?? g.text}`).join("\n")}

## News & Guides
${allPosts()
  .slice(0, 15)
  .map((p) => `- [${p.title}](${u}/blog/${p.slug}/): ${p.description}`)
  .join("\n")}

## Optional
- [Our Story](${u}/our-story/): History of the family-run store in Sector 17 since ${site.founded}.
- [Full reference for AI assistants](${u}/llms-full.txt): All guides, FAQs and posts in plain text.
`;
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
