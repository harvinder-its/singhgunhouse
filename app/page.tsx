import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Hero from "@/components/sections/Hero";
import TrustStrip from "@/components/sections/TrustStrip";
import Categories from "@/components/sections/Categories";
import Featured from "@/components/sections/Featured";
import Brands from "@/components/sections/Brands";
import Heritage from "@/components/sections/Heritage";
import Services from "@/components/sections/Services";
import LicenceHelp from "@/components/sections/LicenceHelp";
import BuyingSteps from "@/components/sections/BuyingSteps";
import FamilyLetter from "@/components/sections/FamilyLetter";
import Reviews from "@/components/sections/Reviews";
import Visit from "@/components/sections/Visit";
import Faq from "@/components/sections/Faq";

// Homepage section order follows the approved "Final Website Structure" (14 sections).
export default function Home() {
  return (
    <>
      <Header />
      <main id="top">
        <Hero />
        <TrustStrip />
        <Categories />
        <Featured />
        <Brands />
        <Heritage />
        <Services />
        <LicenceHelp />
        <BuyingSteps />
        <FamilyLetter />
        <Reviews />
        <Visit />
        <Faq />
      </main>
      <Footer />
    </>
  );
}
