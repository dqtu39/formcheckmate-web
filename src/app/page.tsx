import type { Metadata } from "next";
import { Closing } from "@/components/Closing";
import { Faq } from "@/components/Faq";
import { Footer } from "@/components/Footer";
import { GymSection } from "@/components/GymSection";
import { Hero } from "@/components/Hero";
import { HonestySection } from "@/components/HonestySection";
import { HowItWorks } from "@/components/HowItWorks";
import { Lifts } from "@/components/Lifts";
import { Nav } from "@/components/Nav";
import { Pricing } from "@/components/Pricing";
import { PrivacySection } from "@/components/PrivacySection";
import { Result } from "@/components/Result";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function Home() {
  return (
    <>
      <Nav />
      <main id="main">
        <Hero />
        <Lifts />
        <Result />
        <HowItWorks />
        <GymSection />
        <HonestySection />
        <PrivacySection />
        <Pricing />
        <Faq />
        <Closing />
      </main>
      <Footer />
    </>
  );
}
