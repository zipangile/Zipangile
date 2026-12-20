"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Terminal } from "lucide-react";
import CampaignHeadline from "./CampaignHeadline";

const BUILD_LINES = [
  { text: "$ zipangile build --scope mvp", tone: "cmd" },
  { text: "✓ scope locked · fixed price agreed", tone: "ok" },
  { text: "✓ design system · ready", tone: "ok" },
  { text: "✓ offline-first core · compiled", tone: "ok" },
  { text: "✓ client handover · documented", tone: "ok" },
  { text: "● status: systems online", tone: "live" },
];

/**
 * Hero on the thirds grid (reel 04): headline + copy + CTAs own the
 * left two-thirds on one alignment edge; the build-pipeline panel is
 * the counterweight in the right third, grounded at the baseline.
 * One accent (the white CTA); everything else stays quiet.
 */
export default function Hero() {
  return (
    <section className="bg-[#9721FF] px-6 pb-24 pt-32 md:pt-40">
      <div className="mx-auto grid w-full max-w-7xl items-end gap-12 lg:grid-cols-[2fr_1fr]">
        <div>
          <div className="mb-8">
            <CampaignHeadline
              as="h1"
              align="left"
              lines={[
                { text: "WE BUILD" },
                { text: "DIGITAL" },
                { text: "", accent: "PRODUCTS", accentColor: "#9721FF" },
                { text: "THAT MATTER." },
              ]}
              className="text-5xl md:text-7xl xl:text-[6.5rem]"
            />
          </div>

          <p className="mb-8 max-w-[66ch] text-body text-white md:text-lead">
            Zipangile is a venture studio and engineering firm in Lusaka. We
            design and build MVPs, platforms, and offline-first systems for
            founders — and we engineer digital public goods for the next billion
            users.
          </p>

          {/* Primary CTA gets twice the clearance of any other gap */}
          <div className="flex flex-col gap-4 pt-8 sm:flex-row sm:items-center">
            <Link href="/quote" className="btn-white px-8 py-4 text-lead">
              Start your build
              <ArrowRight className="h-5 w-5" />
            </Link>
            <Link href="/services" className="btn-outline-white px-8 py-4 text-body">
              See what we build
            </Link>
          </div>
        </div>

        {/* Build pipeline panel — the actual product, shown not described */}
        <div className="w-full min-w-0">
          <p className="sr-only">
            Our build pipeline: scope locked with a fixed price agreed, design
            system ready, offline-first core compiled, client handover
            documented. Status: systems online.
          </p>
          <div
            aria-hidden="true"
            className="overflow-hidden rounded-3xl bg-background text-left shadow-lg"
          >
            <div className="flex items-center gap-2 border-b border-divider px-6 py-4">
              <div className="flex gap-2">
                <div className="h-2.5 w-2.5 rounded-full bg-[#FF5F57]" />
                <div className="h-2.5 w-2.5 rounded-full bg-[#FEBC2E]" />
                <div className="h-2.5 w-2.5 rounded-full bg-[#28C840]" />
              </div>
              <div className="ml-4 flex min-w-0 items-center gap-2">
                <Terminal className="h-4 w-4 shrink-0 text-white" />
                <span className="font-mono text-caption tracking-wider text-white">
                  zipangile.studio — build pipeline
                </span>
              </div>
            </div>
            <div className="min-h-[13.5rem] px-6 py-6 font-mono text-sm leading-[2.1]">
              {BUILD_LINES.map((l, i) => (
                <div
                  key={i}
                  className={l.tone === "live" ? "text-[#22C55E]" : "text-white"}
                >
                  {l.text}
                  {i === BUILD_LINES.length - 1 && (
                    <span className="ml-2 inline-block h-[0.9375rem] w-2 align-middle bg-[#22C55E]" />
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
