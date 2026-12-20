"use client";

import React from "react";
import Link from "next/link";
import CampaignHeadline from "./CampaignHeadline";
import {
  PhoneCall,
  Globe,
  Rocket,
  LayoutDashboard,
  CreditCard,
  GraduationCap,
  Wrench,
  Compass,
  ArrowRight,
} from "lucide-react";

// Flat accent colors rotate across the cards — simple, colorful, no glow.
const ACCENTS = ["#9721FF", "#FF2E9A", "#14B8A6", "#3B82F6", "#FFB800"];

// Each service routes to its own flow:
// - book:  /book?service=<slug>  (scheduled, date-picked services)
// - quote: /quote?service=<slug> (scoped builds via the quote wizard)
// - email: mailto:consult@zipangile.tech (conversational engagements)
type ServiceFlow =
  | { kind: "book"; slug: string; label: string }
  | { kind: "quote"; slug: string; label: string }
  | { kind: "email"; label: string };

const SERVICES: { icon: typeof PhoneCall; title: string; price: string; tag: string; body: string; flow: ServiceFlow }[] = [
  {
    icon: PhoneCall,
    title: "Tech Consultation",
    price: "K1,500 / hour · K5,000 / half-day",
    tag: "ADVISE // 01",
    body: "Strategy, architecture reviews, and digital transformation advice from people who actually ship. One honest session can save you a quarter of building the wrong thing.",
    flow: { kind: "book", slug: "tech-consultation", label: "Book now" },
  },
  {
    icon: Globe,
    title: "Website Development",
    price: "from K8,000",
    tag: "BUILD // 02",
    body: "Business sites and landing pages that load fast, rank well, and convert. Designed, built, and deployed — with content you can update yourself.",
    flow: { kind: "quote", slug: "website", label: "Request a quote" },
  },
  {
    icon: Rocket,
    title: "MVP Development",
    price: "from K25,000",
    tag: "BUILD // 03",
    body: "From a validated idea to a working product in weeks, not quarters. We scope tightly, build the smallest thing that proves the bet, and ship something you can put in front of users or investors.",
    flow: { kind: "quote", slug: "mvp", label: "Request a quote" },
  },
  {
    icon: LayoutDashboard,
    title: "Custom Platforms",
    price: "quoted per scope",
    tag: "BUILD // 04",
    body: "Two-sided platforms, training systems, facilitator consoles, dashboards. We design the full loop — the people who run it and the people who use it — and build both sides to work together.",
    flow: { kind: "quote", slug: "custom-platform", label: "Request a quote" },
  },
  {
    icon: CreditCard,
    title: "Payment Integration",
    price: "K5,000 flat",
    tag: "WIRE // 05",
    body: "Mobile money (MTN, Airtel, Zamtel), cards, and bank transfer wired into your site or app through Lenco — with webhooks, receipts, and reconciliation that just works.",
    flow: { kind: "book", slug: "payment-integration", label: "Book now" },
  },
  {
    icon: GraduationCap,
    title: "Team Training",
    price: "K3,000 / person / day",
    tag: "ENABLE // 06",
    body: "Practical workshops for your team — digital tools, product thinking, AI in the workplace. Hands-on, in plain language, built around your actual work.",
    flow: { kind: "book", slug: "team-training", label: "Book now" },
  },
  {
    icon: Wrench,
    title: "Maintenance Retainer",
    price: "from K2,500 / month",
    tag: "CARE // 07",
    body: "Ongoing support for the things we built together — updates, monitoring, small improvements, and someone to call when it matters. No ticket black holes.",
    flow: { kind: "email", label: "Talk to us" },
  },
  {
    icon: Compass,
    title: "Startup Launchpad",
    price: "K7,500 flat",
    tag: "LAUNCH // 08",
    body: "A guided setup package for new startups: cloud credits (AWS, Google, Microsoft for Startups), domains, email infrastructure, payment integration, PACRA incorporation guidance, and warm introductions into the ecosystem — BongoHive, NTBC, ZICTA. We've navigated all of it ourselves, so we shortcut the process for you. Linkages-only intro session: K2,000.",
    flow: { kind: "book", slug: "startup-launchpad", label: "Get started" },
  },
];

function scrollToBooking(e: React.MouseEvent) {
  // Multi-page: booking lives at /book now — pre-select Tech Consultation
  e.preventDefault();
  window.location.href = "/book?service=tech-consultation";
}

function flowHref(flow: ServiceFlow, title: string): string {
  if (flow.kind === "email") {
    return `mailto:consult@zipangile.tech?subject=${encodeURIComponent(`${title} enquiry`)}`;
  }
  return `/${flow.kind}?service=${flow.slug}`;
}

function ServiceCard({
  s,
  accent,
}: {
  s: (typeof SERVICES)[number];
  accent: string;
}) {
  const Icon = s.icon;
  const ctaClass =
    "inline-flex min-h-11 items-center gap-2 text-sm font-semibold uppercase tracking-wider text-white underline underline-offset-4";
  return (
    <div
      className="card flex flex-col border-t-4 p-8 transition-transform duration-[350ms] ease-out hover:-translate-y-1"
      style={{ borderTopColor: accent }}
    >
      <div className="mb-8 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div
          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg"
          style={{ background: accent }}
        >
          <Icon className="h-6 w-6 text-white" />
        </div>
        {/* The price is the anchor: biggest number on the card, full label, tabular */}
        <p className="whitespace-nowrap text-lead font-semibold tabular-nums text-white">
          {s.price}
        </p>
      </div>
      <h3 className="mb-4 text-lead font-semibold tracking-tight text-white md:text-title">
        {s.title}
      </h3>
      <p className="max-w-[66ch] flex-1 text-white">
        {s.body}
      </p>
      <div className="mt-8 flex items-center justify-between gap-4">
        <div className="whitespace-nowrap font-mono text-caption uppercase tracking-widest text-white">
          {s.tag}
        </div>
        {s.flow.kind === "email" ? (
          <a
            href={flowHref(s.flow, s.title)}
            className={ctaClass}
            style={{ textDecorationColor: accent }}
          >
            {s.flow.label}
            <ArrowRight className="w-3.5 h-3.5" />
          </a>
        ) : (
          <button
            onClick={() => {
              window.location.href = flowHref(s.flow, s.title);
            }}
            className={ctaClass}
            style={{ textDecorationColor: accent }}
          >
            {s.flow.label}
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        )}
      </div>
    </div>
  );
}

export default function Services({ preview = false }: { preview?: boolean }) {
  const shown = preview ? SERVICES.slice(0, 4) : SERVICES;

  return (
    <section id="services" className="relative bg-background px-6 py-24 md:py-32">
      <div className="mx-auto max-w-4xl">
        {/* Header */}
        <div className="mb-16 max-w-3xl">
          <p className="mb-4 font-mono text-caption uppercase tracking-widest text-[#14B8A6]">
            STUDIO SERVICES
          </p>
          <CampaignHeadline
            align="left"
            lines={[
              { text: "PRICED IN" },
              { text: "THE OPEN." },
              { text: "BUILT TO", accent: "LAST.", accentColor: "#14B8A6" },
            ]}
            className="text-3xl md:text-6xl max-w-3xl"
          />
          <p className="mt-8 max-w-[66ch] text-body text-white md:text-lead">
            Zipangile is a venture studio and engineering firm in Lusaka. Every
            service below has a real price — no &ldquo;contact us for a
            quote&rdquo; games. Every build is engineered offline-first where it
            matters, with practical AI integration when it earns its place.
          </p>
        </div>

        {/* Services grid — flat cards, colored top borders */}
        <div>
          <div className="flex flex-col gap-6">
            {shown.map((s, i) => (
              <ServiceCard key={s.title} s={s} accent={ACCENTS[i % ACCENTS.length]} />
            ))}

            {preview && (
              <Link
                href="/services"
                className="card flex min-h-11 items-center justify-between gap-4 p-8"
              >
                <div>
                  <p className="mb-2 whitespace-nowrap font-mono text-caption uppercase tracking-[0.2em] text-[#FF2E9A]">
                    + {SERVICES.length - 4} more services
                  </p>
                  <p className="font-semibold text-white">See the full lineup</p>
                </div>
                <ArrowRight className="w-5 h-5 text-white" />
              </Link>
            )}

            <div className="card flex flex-col justify-between border-t-4 border-t-[#9721FF] p-8">
              <div>
                <h3 className="mb-4 text-lead font-semibold tracking-tight text-white md:text-title">
                  Not sure what fits?
                </h3>
                <p className="max-w-[66ch] text-white">
                  Start with a consultation. We&apos;ll tell you honestly whether
                  you need us at all — and what the cheapest correct option is.
                </p>
              </div>
              <button
                onClick={scrollToBooking}
                className="btn-brand mt-12 px-8 py-4 text-body"
              >
                Book a consultation
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
