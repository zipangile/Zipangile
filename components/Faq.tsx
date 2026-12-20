"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ChevronDown, ArrowRight } from "lucide-react";
import CampaignHeadline from "./CampaignHeadline";

/**
 * Objection handling before the CTA (paywall teardown, reel 25, adapted
 * to services): the fears are named and answered here, not buried.
 * Every answer restates a commitment already made elsewhere on the site.
 */
const FAQS = [
  {
    q: "Is the price on this page the price I will pay?",
    a: "For fixed-scope builds, yes — we agree one fixed price up front, before we write a line, and the scope is locked so it can't drift. Services marked “from” or “quoted per scope” depend on what you need; the quote wizard gives an instant itemised estimate, and the final scope and price are confirmed in consultation before anything starts.",
  },
  {
    q: "When do I pay?",
    a: "Not at booking. You pick a service and a date, we confirm the slot within two working days, and only then do we send a payment link — mobile money or card. No payment is taken until your slot is confirmed.",
  },
  {
    q: "What if my idea isn't a fit, or software isn't the answer?",
    a: "We will tell you. The first step is pressure-testing the idea together — who it's for, what changes if it works, and whether software is actually the answer. If it's not a fit, we say so, and a consultation will point you at the cheapest correct option, even if that isn't us.",
  },
  {
    q: "Do I own what you build?",
    a: "Yes. Fixed-scope builds include full source handover, documentation, and team training, so you're not dependent on us to keep the lights on after launch.",
  },
  {
    q: "How long will my build take?",
    a: "It depends on scope, which is why the quote wizard asks about timeline: rush builds run about 4 weeks, standard 8–10 weeks, and flexible 12+ weeks at a lower rate. Speed costs, patience saves — the estimate shows both before you commit.",
  },
  {
    q: "What happens after launch?",
    a: "We ship it, harden it, and hand it over running. If you want us to stay involved, a support retainer covers updates, monitoring, and small improvements — no ticket black holes. If you'd rather run it yourself, the handover is designed for that.",
  },
];

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="bg-background px-6 py-24 md:py-32">
      <div className="mx-auto max-w-4xl">
        <div className="mb-12 md:mb-16">
          <p className="mb-4 font-mono text-caption uppercase tracking-widest text-[#FFB800]">
            QUESTIONS
          </p>
          <CampaignHeadline
            align="left"
            lines={[{ text: "ASKED BEFORE" }, { text: "YOU ", accent: "COMMIT.", accentColor: "#FFB800" }]}
            className="max-w-3xl text-3xl md:text-6xl"
          />
        </div>

        <div className="flex flex-col gap-2">
          {FAQS.map((f, i) => {
            const isOpen = open === i;
            return (
              <div key={f.q} className="card">
                <h3>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${i}`}
                    id={`faq-button-${i}`}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="flex min-h-11 w-full items-center justify-between gap-4 p-6 text-left font-semibold text-white md:p-8"
                  >
                    {f.q}
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 transition-transform duration-[350ms] ${
                        isOpen ? "rotate-180" : ""
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                </h3>
                {isOpen && (
                  <div
                    id={`faq-panel-${i}`}
                    role="region"
                    aria-labelledby={`faq-button-${i}`}
                    className="px-6 pb-6 md:px-8 md:pb-8"
                  >
                    <p className="max-w-[66ch] text-white">{f.a}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-12 text-center">
          <Link
            href="/quote"
            className="btn-brand px-10 py-4 text-lead"
          >
            Get my instant quote
            <ArrowRight className="h-5 w-5" />
          </Link>
          <p className="mt-4 font-mono text-caption uppercase tracking-[0.15em] text-white">
            No account, no sales call, no waiting
          </p>
        </div>
      </div>
    </section>
  );
}
