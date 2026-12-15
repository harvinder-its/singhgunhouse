import type { Metadata } from "next";
import { JsonLd, graph, webPage } from "@/lib/schema";
import { pageMeta, withPlace } from "@/lib/seo";
import Legal from "@/components/Legal";
import { site } from "@/lib/site";

export const metadata: Metadata = pageMeta({ title: "Regulatory Compliance", description: "How Singh Gun House, Chandigarh sells firearms and ammunition lawfully under the Arms Act, 1959 and Arms Rules, 2016: in person, to valid licence holders only.", path: "/compliance/" });

export default function Compliance() {
  return (
    <>
    <JsonLd data={graph(webPage({ path: "/compliance/", name: "Compliance", description: "How Singh Gun House sells lawfully under the Arms Act, 1959 and Arms Rules, 2016." }))} />
    <Legal title="Compliance" intro={`${site.name} is a licensed arms and ammunition dealer. This page explains how we operate.`}>
      <h2>Our dealer licence</h2>
      <p>
        {site.name} operates under Dealer Arms Licence No. {site.licence.number} ({site.licence.form}), UIN{" "}
        {site.licence.uin}, valid up to 31 December 2030, issued by the Additional Secretary (Home), Chandigarh Administration, in accordance with the Arms Act, 1959 and the Arms Rules, 2016 (Ministry of Home Affairs, Government of
        India). Our inventory covers permissible arms (Category III) and restricted (Category I) firearms and ammunition, as our
        licence allows.
      </p>
      <h2>In-person sales only</h2>
      <p>
        We do not sell firearms or ammunition online, by post or by courier. Every sale is completed in person at our licensed premises at{" "}
        {site.address.line1}, {site.address.city} {site.address.pin}.
      </p>
      <h2>Valid licence holders only</h2>
      <p>
        Purchase is conditional on the buyer producing a valid civilian arms licence (Form III) with a matching bore endorsement.
        We sell only within the type, bore and quantity that licence permits, as required by the Arms Act, 1959 and the Arms Rules, 2016. We check the original licence and photo ID before any
        sale and complete every required entry.
      </p>
      <h2>Air guns</h2>
      <p>Whether an air gun needs a licence depends on the model and its specifications. We confirm the requirement for each model before sale.</p>
      <h2>This website</h2>
      <p>
        This website is for information and enquiries only. Product listings do not constitute an offer for sale. Availability,
        specifications and prices are confirmed in store.
      </p>
      <h2>Licence guidance</h2>
      <p>
        Our licence guides are general information in plain language and are not legal advice. Arms licences are issued only by
        the licensing authority, which decides every application. Please confirm current requirements with the authority.
      </p>
      <h2>Responsible ownership</h2>
      <p>
        We encourage safe storage, regular servicing and lawful use at all times. We may decline any sale where we have concerns,
        regardless of licence.
      </p>
    </Legal>
    </>
  );
}
