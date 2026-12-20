"use client";

import React from "react";
import CampaignHeadline from "./CampaignHeadline";

const STEPS = [
  {
    n: "01",
    accent: "#9721FF",
    title: "Discover",
    body: "You tell us the idea or the problem. We pressure-test it together — who it's for, what changes if it works, and whether software is actually the answer. If it's not a fit, we say so.",
  },
  {
    n: "02",
    accent: "#FF2E9A",
    title: "Scope",
    body: "We define the smallest build that proves the bet: features, timeline, and a fixed price. You know exactly what you're getting and what it costs before a single line is written.",
  },
  {
    n: "03",
    accent: "#14B8A6",
    title: "Build",
    body: "Design, engineering, and testing in tight cycles with you in the loop. Weekly demos, real progress you can click — no black boxes, no surprises at the end.",
  },
  {
    n: "04",
    accent: "#3B82F6",
    title: "Launch",
    body: "We ship it, harden it, and hand it over running. Documentation, training for your team, and a clean handover so you're not dependent on us to keep the lights on.",
  },
  {
    n: "05",
    accent: "#FFB800",
    title: "Partner",
    body: "After launch, we stay in your corner — support retainers, iteration sprints, or a longer partnership as you grow. We win when the product keeps working for you.",
  },
];

export default function HowItWorks() {
  return (
    <section id="process" className="relative border-t border-divider bg-background px-6 py-24 md:py-32">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16">
          <p className="mb-4 font-mono text-caption uppercase tracking-widest text-[#FF2E9A]">
            HOW IT WORKS
          </p>
          <CampaignHeadline
            align="left"
            lines={[
              { text: "BUILT FOR", accent: "FOUNDERS.", accentColor: "#14B8A6" },
              { text: "NOT COMMITTEES." },
            ]}
            className="text-3xl md:text-6xl max-w-3xl"
          />
        </div>

        <div className="relative">
          <div className="pointer-events-none absolute left-0 right-0 top-6 hidden h-px bg-divider lg:block" />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-6">
            {STEPS.map((s) => (
              <div key={s.n} className="relative">
                <div
                  className="w-12 h-12 rounded-full flex items-center justify-center mb-6 relative z-10"
                  style={{ background: s.accent }}
                >
                  <span className="font-mono text-sm tabular-nums text-white">{s.n}</span>
                </div>
                <h3 className="mb-2 text-lead font-semibold tracking-tight text-white">
                  {s.title}
                </h3>
                <p className="text-white">
                  {s.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
