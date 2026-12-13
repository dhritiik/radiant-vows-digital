import { useState } from "react";
import Navbar from "@/components/Navbar";
import DeckStage from "@/components/DeckStage";
import FilmWall from "@/components/FilmWall";
import WaveSection from "@/components/WaveSection";
import GuestSection from "@/components/GuestSection";
import FeaturesSection from "@/components/FeaturesSection";
import SamplesSection from "@/components/SamplesSection";
import StepsSection from "@/components/StepsSection";
//import PricingSection from "@/components/PricingSection";
import FaqSection from "@/components/FaqSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import InvitePreview from "@/components/InvitePreview";
import type { Design } from "@/data/designs";
import "./landing.css";

const Index = () => {
  const [preview, setPreview] = useState<Design | null>(null);

  return (
    <div id="top" className="landing">
      <Navbar />
      <main>
        <DeckStage onOpen={setPreview} />
        <FilmWall onOpen={setPreview} />
        <WaveSection />
        <FeaturesSection />
        <SamplesSection onOpen={setPreview} />
        <GuestSection />
        <StepsSection />
        {/*   <PricingSection />  */}
        <FaqSection />
        <ContactSection />
      </main>
      <Footer />
      <InvitePreview design={preview} onClose={() => setPreview(null)} />
    </div>
  );
};

export default Index;
