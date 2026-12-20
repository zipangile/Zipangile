import React from "react";
import type { Metadata } from "next";
import QuoteWizard from "../../components/QuoteWizard";
import Footer from "../../components/Footer";

export const metadata: Metadata = {
  title: "Instant Quote",
  description:
    "What would it cost to build your idea? Walk through it in under a minute and get an instant, itemised estimate in kwacha. No account, no sales call, no waiting.",
  alternates: { canonical: "/quote" },
};

/**
 * /quote — the idea-to-quote wizard as a dedicated page.
 * More room, better focus: the full four-step flow without competing sections.
 */
export default function QuotePage() {
  return (
    <main className="min-h-svh bg-background pt-24 text-text antialiased">
      <QuoteWizard standalone />
      <Footer />
    </main>
  );
}
