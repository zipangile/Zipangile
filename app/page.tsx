import React from "react";
import Hero from "../components/Hero";
import Services from "../components/Services";
import { ShowcasePreview } from "../components/Showcase";
import HowItWorks from "../components/HowItWorks";
import CtaSection from "../components/CtaSection";
import Footer from "../components/Footer";

/**
 * Home — hero → services preview → showcase → process → CTA.
 * The quote wizard and booking live on their own pages.
 */
export default function Home() {
  return (
    <main className="min-h-svh bg-background text-text antialiased">
      <Hero />
      <Services preview />
      <ShowcasePreview />
      <HowItWorks />
      <CtaSection />
      <Footer />
    </main>
  );
}
