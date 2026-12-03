import Hero from "@/components/sections/Hero";
import { graph, JsonLd, webPage } from "@/lib/schema";
import Featured from "@/components/sections/Featured";
import Services from "@/components/sections/Services";
import Heritage from "@/components/sections/Heritage";
import Collections from "@/components/sections/Collections";
import Brands from "@/components/sections/Brands";
import LicenceHelp from "@/components/sections/LicenceHelp";
import BuyingSteps from "@/components/sections/BuyingSteps";
import FamilyLetter from "@/components/sections/FamilyLetter";
import Reviews from "@/components/sections/Reviews";
import Visit from "@/components/sections/Visit";
import Faq from "@/components/sections/Faq";
import Compliance from "@/components/sections/Compliance";

// Homepage order, v2: photo-led layout (Gunslinger reference) with the approved content.
export default function Home() {
  return (
    <>
      <JsonLd data={graph(webPage({ path: "/", name: "Singh Gun House, licensed arms dealer in Chandigarh since 1975", description: "Licensed gun shop in Sector 17, Chandigarh, serving Mohali and Panchkula since 1975." }))} />
      <Hero />
      <Featured />
      <Services />
      <Heritage />
      <Collections />
      {/* <Brands /> hidden until the client sends real brand logos */}
      <LicenceHelp />
      <BuyingSteps />
      <FamilyLetter />
      <Reviews />
      <Visit />
      <Faq />
      <Compliance />
    </>
  );
}
