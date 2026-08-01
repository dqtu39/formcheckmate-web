import { Faq } from "@/components/Faq";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { HonestySection } from "@/components/HonestySection";
import { LiftRules } from "@/components/LiftRules";
import { LoopSection } from "@/components/LoopSection";
import { Nav } from "@/components/Nav";
import { Pricing } from "@/components/Pricing";
import { PrivacySection } from "@/components/PrivacySection";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <LoopSection />
        <LiftRules />
        <HonestySection />
        <PrivacySection />
        <Pricing />
        <Faq />
      </main>
      <Footer />
    </>
  );
}
