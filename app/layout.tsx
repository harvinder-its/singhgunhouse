import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { site } from "@/lib/site";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import AgeGate from "@/components/AgeGate";
import "./globals.css";

const bebas = localFont({
  src: "./fonts/BebasNeue-Regular.ttf",
  variable: "--font-bebas",
  display: "swap",
});
const caslonText = localFont({
  src: [
    { path: "./fonts/LibreCaslonText-Variable.ttf", style: "normal" },
    { path: "./fonts/LibreCaslonText-Italic-Variable.ttf", style: "italic" },
  ],
  variable: "--font-caslon-text",
  display: "swap",
});
const workSans = localFont({
  src: "./fonts/WorkSans-Variable.ttf",
  variable: "--font-work",
  display: "swap",
});
const garamond = localFont({
  src: "./fonts/EBGaramond-Variable.ttf",
  variable: "--font-garamond",
  display: "swap",
});
const gurmukhi = localFont({
  src: "./fonts/NotoSerifGurmukhi-Variable.ttf",
  variable: "--font-gurmukhi",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Singh Gun House | Licensed Arms Dealer in Sector 17, Chandigarh since 1975",
    template: "%s | Singh Gun House, Chandigarh",
  },
  description:
    "Singh Gun House, SCO 38-39, Sector 17-A, Chandigarh. Licensed arms and ammunition dealer since 1975. Servicing, repairs and arms licence guidance. Sales in store only, to valid licence holders.",
  openGraph: {
    title: "Singh Gun House, Chandigarh. Since 1975.",
    description: "Licensed arms and ammunition dealer in Sector 17-A, Chandigarh.",
    locale: "en_IN",
    type: "website",
  },
};

export const viewport: Viewport = { themeColor: "#14223D" };

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Store",
  name: site.name,
  description: "Licensed arms and ammunition dealer in Sector 17, Chandigarh since 1975",
  foundingDate: String(site.founded),
  telephone: "+91-172-2707542",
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
  const fonts = [bebas, caslonText, workSans, garamond, gurmukhi].map((f) => f.variable).join(" ");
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
        <AgeGate />
      </body>
    </html>
  );
}
