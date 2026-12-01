import type { Metadata } from "next";
import { JsonLd, graph, webPage } from "@/lib/schema";
import { pageMeta, withPlace } from "@/lib/seo";
import Legal from "@/components/Legal";
import { site } from "@/lib/site";

export const metadata: Metadata = pageMeta({ title: "Privacy Policy", description: "How Singh Gun House, Chandigarh handles personal information you share through this website, including WhatsApp enquiries and phone calls.", path: "/privacy-policy/" });

export default function Privacy() {
  return (
    <>
    <JsonLd data={graph(webPage({ path: "/privacy-policy/", name: "Privacy Policy", description: "How Singh Gun House handles personal information." }))} />
    <Legal title="Privacy Policy" intro="We collect as little information as possible, and only to answer your enquiry.">
      <h2>What we collect</h2>
      <p>
        When you use the enquiry form, your name, phone number, topic and message are placed into a WhatsApp message on your own
        device. Nothing is stored on this website. You choose whether to send the message.
      </p>
      <h2>How we use it</h2>
      <p>We use the details you send only to reply to your enquiry. We do not sell or share them for marketing.</p>
      <h2>Third-party services</h2>
      <p>
        This website shows a Google Map and links to WhatsApp. These services may set their own cookies or collect usage data
        under their own privacy policies.
      </p>
      <h2>Your choices</h2>
      <p>
        To ask what we hold about you, or to have your messages deleted, call us on {site.phone.display} or visit the store.
      </p>
      <h2>Changes</h2>
      <p>We may update this policy. The date at the top shows the latest version.</p>
    </Legal>
    </>
  );
}
