import React from "react";
import type { Metadata } from "next";
import Footer from "../../components/Footer";

export const metadata: Metadata = {
  title: "Terms of Use",
  description:
    "Terms of use for zipangile.tech — copyright, anti-scraping, quotes, bookings, and how engagements with Zipangile Digital Media Services work.",
  alternates: { canonical: "/terms" },
};

const SECTIONS: { title: string; body: string[] }[] = [
  {
    title: "Who we are",
    body: [
      "This website is operated by Zipangile Digital Media Services, a venture studio and engineering firm in Lusaka, Zambia. You can reach us at consult@zipangile.tech or on 0976 557 502.",
    ],
  },
  {
    title: "Copyright and intellectual property",
    body: [
      "© Zipangile Digital Media Services. All rights reserved. The content of this site — text, design, layout, graphics, logos, and code — is our intellectual property or used with permission. You may view and share links to these pages for your own reference, but you may not copy, reproduce, republish, or create derivative works from them without our prior written permission.",
      "Client work is different: where we build for you under a written engagement, ownership and handover of that work are governed by that engagement, which for fixed-scope builds includes full source handover.",
    ],
  },
  {
    title: "No scraping or automated copying",
    body: [
      "You may not scrape, crawl (beyond ordinary search-engine indexing that respects our robots.txt), data-mine, mirror, or systematically extract content from this site, whether by automated tools, AI agents, or otherwise, for the purpose of copying our content, pricing presentation, design, or service offering, or building a competing or derivative site. Automated access that burdens the site or attempts to bypass rate limits or security controls is prohibited.",
    ],
  },
  {
    title: "Quotes and prices",
    body: [
      "Prices shown on this site are in Zambian kwacha (ZMW). The instant quote wizard produces an indicative estimate only — it is not a binding offer. Final scope, timeline, and price are confirmed in consultation and recorded in a written engagement before work begins. For fixed-scope builds, the agreed price is fixed for the agreed scope.",
    ],
  },
  {
    title: "Bookings and payment",
    body: [
      "Booking a consultation through this site is a request, not a confirmed appointment. We confirm slots within two working days and only then send a payment link (mobile money or card). No payment is taken until your slot is confirmed. If you need to move a confirmed session, contact us and we will reschedule in good faith.",
    ],
  },
  {
    title: "Equity partnership applications",
    body: [
      "Submitting an equity partnership application does not create a partnership, investment, or any obligation on either side. We take on a small number of partnerships each year; any partnership is only formed under a separate written agreement.",
    ],
  },
  {
    title: "Acceptable use",
    body: [
      "You agree not to misuse this site: no attempting to gain unauthorised access, submitting false information, interfering with the site's operation, or using it for unlawful purposes. We may restrict access where this happens.",
    ],
  },
  {
    title: "Liability",
    body: [
      "We work to keep this site accurate and available, but it is provided “as is”. To the extent permitted by Zambian law, we are not liable for losses arising from reliance on indicative estimates or from the site being unavailable. Nothing in these terms limits liability that cannot be limited by law.",
    ],
  },
  {
    title: "Changes to these terms",
    body: [
      "We may update these terms from time to time; the version on this page is the current one. Continued use of the site after a change means you accept the updated terms.",
    ],
  },
];

export default function TermsPage() {
  return (
    <main className="min-h-svh bg-background pt-24 text-text antialiased">
      <section className="px-6 py-24 md:py-32">
        <div className="mx-auto max-w-3xl">
          <p className="mb-4 font-mono text-caption uppercase tracking-[0.3em] text-[#14B8A6]">
            TERMS OF USE
          </p>
          <h1 className="font-display mb-8 text-heading text-white md:text-display">
            Terms of use
          </h1>
          <div className="flex flex-col gap-12">
            {SECTIONS.map((s) => (
              <div key={s.title}>
                <h2 className="mb-4 text-lead font-semibold text-white">{s.title}</h2>
                {s.body.map((p) => (
                  <p key={p.slice(0, 32)} className="mb-4 max-w-[66ch] text-white">
                    {p}
                  </p>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}
