"use client";

import React from "react";
import { FileCheck2, LifeBuoy, Handshake, ArrowUpRight } from "lucide-react";
import CampaignHeadline from "./CampaignHeadline";

const MODELS = [
  {
    icon: FileCheck2,
    accent: "#9721FF",
    name: "Fixed-scope build",
    tag: "MODEL // 01",
    headline: "One build. One price. No surprises.",
    body: "You bring the idea, we scope it tightly and build it for a fixed fee. You know the full price before we write a line — and the scope is locked so it can't drift.",
    points: ["Fixed price agreed up front", "Weekly demos, full source handover", "Documentation + team training included"],
    featured: true,
    cta: "Request a quote",
    flow: { kind: "quote" as const },
  },
  {
    icon: LifeBuoy,
    accent: "#FF2E9A",
    name: "Build + support retainer",
    tag: "MODEL // 02",
    headline: "Launch it, then keep improving it.",
    body: "A fixed-scope build followed by an ongoing partnership: we keep the product running, ship improvements, and add features as your users teach you what matters.",
    points: ["Priority support + uptime care", "Monthly iteration sprints", "Roadmap guidance as you grow"],
    featured: false,
    cta: "Talk to us",
    flow: { kind: "email" as const, subject: "Build + support retainer enquiry" },
  },
  {
    icon: Handshake,
    accent: "#14B8A6",
    name: "Equity partnership",
    tag: "MODEL // 03",
    headline: "For exceptional founders, we build alongside you.",
    body: "A small number of partnerships each year where we take a stake and build with you long-term — product, technical strategy, and ongoing engineering. Selective by design.",
    points: ["Application + founder conversation", "Long-term technical partnership", "Aligned incentives, shared upside"],
    featured: false,
    cta: "Apply",
    flow: { kind: "page" as const, href: "/apply" },
  },
];

export default function EngagementModels() {
  const flowHref = (m: (typeof MODELS)[number]): string => {
    if (m.flow.kind === "email") {
      return `mailto:consult@zipangile.tech?subject=${encodeURIComponent(m.flow.subject)}`;
    }
    if (m.flow.kind === "page") {
      return m.flow.href;
    }
    return "/quote";
  };

  return (
    <section id="models" className="relative border-t border-divider bg-background px-6 py-24 md:py-32">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16">
          <p className="mb-4 font-mono text-caption uppercase tracking-[0.3em] text-[#3B82F6]">
            ENGAGEMENT MODELS
          </p>
          <CampaignHeadline
            align="left"
            lines={[
              { text: "THREE HONEST WAYS" },
              { text: "TO", accent: "WORK WITH US.", accentColor: "#3B82F6" },
            ]}
            className="text-3xl md:text-6xl max-w-3xl"
          />
          <p className="mt-8 max-w-[66ch] text-body text-white md:text-lead">
            No inflated promises, no hidden meters. Pick the shape that fits
            where you are — every engagement starts with a conversation.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {MODELS.map((m) => {
            const Icon = m.icon;
            return (
              <div
                key={m.name}
                className={`flex flex-col rounded-3xl p-8 shadow-sm ${
                  m.featured ? "bg-[#9721FF]" : "bg-surface border-t-4"
                }`}
                style={m.featured ? undefined : { borderTopColor: m.accent }}
              >
                {m.featured && (
                  <div className="chip mb-8 self-start bg-white px-4 py-2 font-mono text-caption font-semibold uppercase tracking-[0.2em] text-[#9721FF]">
                    Most common
                  </div>
                )}
                <div
                  className={`w-12 h-12 rounded-xl flex items-center justify-center mb-8 ${
                    m.featured ? "bg-white/15" : ""
                  }`}
                  style={m.featured ? undefined : { background: m.accent }}
                >
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <p className="mb-4 whitespace-nowrap font-mono text-caption uppercase tracking-[0.25em] text-white">
                  {m.tag}
                </p>
                <h3 className="mb-4 text-lead font-semibold tracking-tight text-white md:text-title">
                  {m.name}
                </h3>
                <p className="mb-4 font-semibold text-white">{m.headline}</p>
                <p className="mb-8 text-white">
                  {m.body}
                </p>
                <ul className="space-y-3 mb-10">
                  {m.points.map((pt) => (
                    <li key={pt} className="flex items-start gap-3 text-white">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-white" />
                      {pt}
                    </li>
                  ))}
                </ul>
                {m.flow.kind === "email" ? (
                  <a
                    href={flowHref(m)}
                    className={`mt-auto px-6 py-4 text-body ${
                      m.featured ? "btn-white" : "btn-outline-white"
                    }`}
                  >
                    {m.cta}
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                ) : (
                  <button
                    onClick={() => {
                      window.location.href = flowHref(m);
                    }}
                    className={`mt-auto px-6 py-4 text-body ${
                      m.featured ? "btn-white" : "btn-outline-white"
                    }`}
                  >
                    {m.cta}
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
