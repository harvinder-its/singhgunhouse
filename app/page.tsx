import Hero from "@/components/sections/Hero";
import TrustStrip from "@/components/sections/TrustStrip";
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
      <Hero />
      <TrustStrip />
      <Featured />
      <Services />
      <Heritage />
      <Collections />
      <Brands />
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
