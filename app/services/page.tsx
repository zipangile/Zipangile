import React from "react";
import type { Metadata } from "next";
import Services from "../../components/Services";
import EngagementModels from "../../components/EngagementModels";
import Faq from "../../components/Faq";
import CtaSection from "../../components/CtaSection";
import Footer from "../../components/Footer";

export const metadata: Metadata = {
  title: "Services & Pricing",
  description:
    "Priced in the open: tech consultation from K1,500/hr, websites from K8,000, MVPs from K25,000, payment integration, training, and equity partnerships — Lusaka, Zambia.",
  alternates: { canonical: "/services" },
};

/**
 * /services — the full services lineup, engagement models,
 * objection-handling FAQ, then the CTA.
 */
export default function ServicesPage() {
  return (
    <main className="min-h-svh bg-background pt-24 text-text antialiased">
      <Services />
      <EngagementModels />
      <Faq />
      <CtaSection />
      <Footer />
    </main>
  );
}
