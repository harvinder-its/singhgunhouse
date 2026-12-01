import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { site } from "@/lib/site";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import AgeGate from "@/components/AgeGate";
import WhatsAppFloat from "@/components/WhatsAppFloat";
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
  alternates: { canonical: "/" },
  applicationName: site.name,
  category: "Shopping",
  robots: { index: true, follow: true, "max-image-preview": "large" },
  twitter: { card: "summary_large_image", images: ["/og-image.jpg"] },
  title: {
    default: "Licensed Arms Dealer in Chandigarh Since 1975 | Singh Gun House",
    template: "%s | Singh Gun House",
  },
  description:
    "Licensed gun shop in Sector 17, Chandigarh since 1975, serving Mohali and Panchkula. Firearms, air guns, servicing and licence guidance. In-store sales only.",
  openGraph: {
    title: "Licensed Arms Dealer in Chandigarh Since 1975 | Singh Gun House",
    description: "Licensed gun shop in Sector 17, Chandigarh since 1975, serving Mohali and Panchkula. Firearms, air guns, servicing and licence guidance. In-store sales only.",
    locale: "en_IN",
    type: "website",
    siteName: site.name,
    url: "/",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "Singh Gun House, licensed arms dealer in Sector 17, Chandigarh, since 1975" }],
  },
};

export const viewport: Viewport = { themeColor: "#14223D" };

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Store",
  "@id": `${site.url}/#store`,
  name: site.name,
  url: site.url,
  logo: `${site.url}/assets/logo-icon.png`,
  image: `${site.url}/og-image.jpg`,
  hasMap: site.mapsUrl,
  areaServed: [
    { "@type": "City", name: "Chandigarh" },
    { "@type": "City", name: "Mohali" },
    { "@type": "City", name: "Panchkula" },
  ],
  knowsAbout: ["Arms licence guidance", "Firearm servicing", "Air guns"],
  description: "Licensed arms and ammunition dealer in Sector 17, Chandigarh since 1975, serving Chandigarh, Mohali and Panchkula (the Tricity).",
  slogan: "Licensed arms dealer in Chandigarh since 1975",
  sameAs: [site.mapsUrl],
  foundingDate: String(site.founded),
  telephone: "+91-172-2707542",
  contactPoint: [{ "@type": "ContactPoint", telephone: "+91-93161-14971", contactType: "customer service", areaServed: "IN", availableLanguage: ["en", "pa", "hi"] }],
  address: {
    "@type": "PostalAddress",
    streetAddress: `${site.address.line1}, ${site.address.landmark}`,
    addressLocality: site.address.city,
    postalCode: site.address.pin,
    addressCountry: "IN",
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      opens: "10:00",
      closes: "18:30",
    },
  ],
};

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
