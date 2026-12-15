import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { site } from "@/lib/site";
import { graph, serviceNodes, STORE_ID, WEBSITE_ID } from "@/lib/schema";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import AgeGate from "@/components/AgeGate";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import Analytics from "@/components/Analytics";
import { GTM_ID } from "@/lib/gtm";
import "./globals.css";

const bebas = localFont({
  src: "./fonts/BebasNeue-Regular.woff2",
  variable: "--font-bebas",
  display: "swap",
});
const caslonText = localFont({
  src: [
    { path: "./fonts/LibreCaslonText-Variable.woff2", style: "normal" },
    { path: "./fonts/LibreCaslonText-Italic-Variable.woff2", style: "italic" },
  ],
  variable: "--font-caslon-text",
  display: "swap",
  preload: false,
});
const workSans = localFont({
  src: "./fonts/WorkSans-Variable.woff2",
  variable: "--font-work",
  display: "swap",
  weight: "400 600",
});
const gurmukhi = localFont({
  src: "./fonts/NotoSerifGurmukhi-Variable.woff2",
  variable: "--font-gurmukhi",
  display: "swap",
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  alternates: { canonical: "/", types: { "application/rss+xml": [{ url: "/blog/rss.xml", title: "Singh Gun House: News & Guides" }] } },
  other: { "geo.region": "IN-CH", "geo.placename": "Chandigarh" },
  applicationName: site.name,
  category: "Shopping",
  robots: { index: true, follow: true, "max-image-preview": "large" },
  twitter: { card: "summary_large_image", images: ["/og-image.jpg"] },
  title: {
    default: "Singh Gun House Chandigarh | Licensed Arms Dealer Since 1975",
    template: "%s | Singh Gun House",
  },
  description:
    "Licensed gun shop in Sector 17, Chandigarh since 1975, serving Mohali and Panchkula. Firearms, air guns, servicing and licence guidance. In-store sales only.",
  openGraph: {
    title: "Singh Gun House Chandigarh | Licensed Arms Dealer Since 1975",
    description: "Licensed gun shop in Sector 17, Chandigarh since 1975, serving Mohali and Panchkula. Firearms, air guns, servicing and licence guidance. In-store sales only.",
    locale: "en_IN",
    type: "website",
    siteName: site.name,
    url: "/",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "Singh Gun House, licensed arms dealer in Sector 17, Chandigarh, since 1975" }],
  },
};

export const viewport: Viewport = { themeColor: "#14223D" };

const jsonLd = graph(
  {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    url: site.url,
    name: site.name,
    alternateName: [site.namePa, "Singh Gun House Chandigarh"],
    inLanguage: "en-IN",
    publisher: { "@id": STORE_ID },
  },
  {
    "@type": ["Store", "LocalBusiness"],
    "@id": STORE_ID,
    name: site.name,
    alternateName: site.namePa,
    url: site.url,
    logo: `${site.url}/assets/logo-icon.png`,
    image: [`${site.url}/og-image.jpg`, `${site.url}/images/singh-gun-house-gunroom-interior-1440.webp`],
    hasMap: site.mapsUrl,
    sameAs: [site.mapsUrl, ...site.social.map((x) => x.href)],
    email: site.email,
    telephone: "+91-172-2707542",
    description:
      "Licensed arms and ammunition dealer in Sector 17, Chandigarh since 1975, serving Chandigarh, Mohali and Panchkula (the Tricity). Firearms, air guns, accessories, servicing, repairs, valuation, safe custody and arms licence guidance. Sales in store only, to valid licence holders.",
    slogan: "Licensed arms dealer in Chandigarh since 1975",
    foundingDate: String(site.founded),
    identifier: [
      { "@type": "PropertyValue", propertyID: "Dealer Arms Licence No.", value: site.licence.number },
      { "@type": "PropertyValue", propertyID: "NDAL UIN", value: site.licence.uin },
    ],
    hasCredential: {
      "@type": "EducationalOccupationalCredential",
      name: `Dealer Arms Licence (${site.licence.form})`,
      credentialCategory: "licence",
      identifier: site.licence.number,
      expires: site.licence.validUntil,
      recognizedBy: { "@type": "GovernmentOrganization", name: "Chandigarh Administration (Home Department)" },
    },
    foundingLocation: { "@type": "Place", name: "Sector 17, Chandigarh" },
    areaServed: ["Chandigarh", "Mohali", "Panchkula"].map((name) => ({ "@type": "City", name })),
    knowsAbout: [
      "Arms licence guidance in Chandigarh",
      "Arms Act 1959 and Arms Rules 2016",
      "Firearm servicing and repairs",
      "Air rifles and air pistols",
      "Sporting shotguns and rifles",
      "Safe custody of firearms",
      "Valuation of antique and inherited firearms",
      "Sport shooting in the Tricity",
    ],
    contactPoint: [
      { "@type": "ContactPoint", telephone: "+91-93161-14971", contactType: "customer service", areaServed: "IN", availableLanguage: ["en", "pa", "hi"] },
    ],
    address: {
      "@type": "PostalAddress",
      streetAddress: `${site.address.line1}, ${site.address.landmark}`,
      addressLocality: site.address.city,
      addressRegion: "Chandigarh",
      postalCode: site.address.pin,
      addressCountry: "IN",
    },
    geo: { "@type": "GeoCoordinates", latitude: 30.7434, longitude: 76.78473 },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
        opens: "10:00",
        closes: "18:00",
      },
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Services",
      itemListElement: serviceNodes().map((s) => ({ "@type": "Offer", itemOffered: s })),
    },
  },
);

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const fonts = [bebas, caslonText, workSans, gurmukhi].map((f) => f.variable).join(" ");
  return (
    <html lang="en-IN" className={fonts} suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var t=localStorage.getItem("sgh-theme");if(!t)t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";document.documentElement.dataset.theme=t;if(localStorage.getItem("sgh-age")==="ok")document.documentElement.dataset.age="ok"}catch(e){}`,
          }}
        />
      </head>
      <body>
        <noscript>
          <iframe src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`} height="0" width="0" style={{ display: "none", visibility: "hidden" }} title="Google Tag Manager" />
        </noscript>
        <Analytics />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <Header />
        <main id="top">{children}</main>
        <Footer />
        <WhatsAppFloat />
        <AgeGate />
      </body>
    </html>
  );
}
