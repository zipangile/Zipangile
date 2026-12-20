import React from "react";
import type { Metadata } from "next";
import EquityApplicationForm from "../../components/EquityApplicationForm";
import Footer from "../../components/Footer";

export const metadata: Metadata = {
  title: "Equity Partnership",
  description:
    "For exceptional founders, Zipangile builds alongside you for a stake. Apply for an equity partnership — a small number each year, selective by design.",
  alternates: { canonical: "/apply" },
};

/**
 * /apply — equity partnership application as a dedicated page.
 * Structured intake (founder → startup → the ask) posting to the Hub's
 * /api/v1/zipangile-equity-application endpoint.
 */
export default function ApplyPage() {
  return (
    <main className="min-h-svh bg-background pt-24 text-text antialiased">
      <EquityApplicationForm />
      <Footer />
    </main>
  );
}
