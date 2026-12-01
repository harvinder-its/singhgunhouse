import type { Metadata } from "next";
import { JsonLd, graph, webPage } from "@/lib/schema";
import { pageMeta, withPlace } from "@/lib/seo";
import Legal from "@/components/Legal";
import { site } from "@/lib/site";

export const metadata: Metadata = pageMeta({ title: "Terms of Use", description: "Terms for using the Singh Gun House website, including how product information, licence guidance and enquiries are provided. Sales happen in store only.", path: "/terms-of-use/" });

export default function Terms() {
  return (
    <>
    <JsonLd data={graph(webPage({ path: "/terms-of-use/", name: "Terms of Use", description: "Terms for using the Singh Gun House website." }))} />
    <Legal title="Terms of Use" intro={`By using this website you agree to these terms. The site is operated by ${site.name}, ${site.address.city}.`}>
      <h2>Information only</h2>
      <p>
        This website provides information about our store, products and services. It does not sell firearms or ammunition. All
        sales are made in person, only to holders of a valid arms licence.
      </p>
      <h2>Accuracy</h2>
      <p>
        We try to keep information accurate, but products, specifications and availability can change. Licence guidance is general
        information, not legal advice. Please confirm requirements with the licensing authority.
      </p>
      <h2>Images and content</h2>
      <p>Text, photographs and the {site.name} name and logo belong to us and may not be reused without permission.</p>
      <h2>Links</h2>
      <p>Links to other websites, such as Google Maps and WhatsApp, are provided for convenience. We are not responsible for their content.</p>
      <h2>Governing law</h2>
      <p>These terms are governed by the laws of India, and the courts at Chandigarh have jurisdiction.</p>
      <h2>Contact</h2>
      <p>
        Questions about these terms: call {site.phone.display} or visit us at {site.address.line1}, {site.address.city}.
      </p>
    </Legal>
    </>
  );
}
