import type { Metadata } from "next";
import { Answers } from "@/components/Answers";
import { Closing } from "@/components/Closing";
import { Faq } from "@/components/Faq";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { HonestySection } from "@/components/HonestySection";
import { HowItWorks } from "@/components/HowItWorks";
import { Nav } from "@/components/Nav";
import { Pricing } from "@/components/Pricing";
import { PrivacySection } from "@/components/PrivacySection";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function Home() {
  return (
    <>
      <Nav />
      <main id="main">
        <Hero />
        <Answers />
        <HowItWorks />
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
