import React from "react";
import type { Metadata } from "next";
import Showcase from "../../components/Showcase";
import CtaSection from "../../components/CtaSection";
import Footer from "../../components/Footer";

const TITLE = "Showcase — Products, Sister Brands & Client Work";
const DESCRIPTION =
  "What Zipangile has built and runs: UbuntuPlay offline-first education, Zilile music streaming, the Mainstream publishing network, and client websites for Kindline, MBHF and Hermes Drones.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/showcase" },
  openGraph: {
    type: "website",
    siteName: "Zipangile",
    locale: "en_ZM",
    url: "https://zipangile.tech/showcase",
    title: `${TITLE} | Zipangile`,
    description: DESCRIPTION,
    images: [
      {
        url: "/images/showcase/ubuntuplay.jpg",
        width: 960,
        height: 504,
        alt: "UbuntuPlay — a Zipangile product",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${TITLE} | Zipangile`,
    description: DESCRIPTION,
    images: ["/images/showcase/ubuntuplay.jpg"],
  },
};

/**
 * /showcase — products, sister brands and client work,
 * then the CTA. Only live public sites are linked.
 */
export default function ShowcasePage() {
  return (
    <main className="min-h-svh bg-background pt-24 text-text antialiased">
      <Showcase />
      <CtaSection />
      <Footer />
    </main>
  );
}
