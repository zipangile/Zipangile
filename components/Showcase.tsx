import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight, Lock } from "lucide-react";
import CampaignHeadline from "./CampaignHeadline";

/**
 * Showcase — products, sister brands and client work.
 *
 * Honesty rules baked into the data:
 * - Only live, public sites get links (verified 20 Dec 2026).
 * - Hermes Drones is in demo mode: name + description only, no link.
 * - Toolkit Studio is an internal, password-gated tool: labelled, no link.
 * - UbuntuPlay / Zilile / the Mainstream network are brands under
 *   Zipangile Digital Media Services — not separate legal companies.
 * - No invented results, stats or testimonials.
 */

type Work = {
  name: string;
  tag: string;
  body: string;
  chips: string[];
  image?: string;
  imageAlt?: string;
  href?: string;
  hrefLabel?: string;
  note?: string;
};

const PRODUCTS: Work[] = [
  {
    name: "UbuntuPlay",
    tag: "PRODUCT // EDUCATION",
    body: "Offline-first educational gaming for Zambian classrooms. A teacher's phone becomes the classroom server over a Wi-Fi hotspot — curriculum-aligned games, an on-device AI tutor (Gogo), and support for Bemba, Nyanja, Tonga and Lozi, with no internet required in class.",
    chips: ["Offline-first", "Curriculum-aligned games", "Local languages"],
    image: "/images/showcase/ubuntuplay.jpg",
    imageAlt: "UbuntuPlay — offline-first educational gaming for Zambian classrooms",
    href: "https://ubuntuplay.zipangile.tech",
    hrefLabel: "ubuntuplay.zipangile.tech",
  },
  {
    name: "Zilile",
    tag: "PRODUCT // MUSIC",
    body: "Zambian and African music streaming, built for local artists and listeners: stream the catalogue, discover new releases, and listen to live radio — with artist-first payouts through mobile money.",
    chips: ["Music streaming", "Live radio", "Artist-first payouts"],
    image: "/images/showcase/zilile.jpg",
    imageAlt: "Zilile — Africa's sound everywhere",
    href: "https://zilile.zipangile.tech",
    hrefLabel: "zilile.zipangile.tech",
  },
  {
    name: "Birds of Zambia",
    tag: "PRODUCT // NATURE TECH",
    body: "Offline-first bird identification and citizen-science sightings for Zambia: on-device photo ID, an illustrated field guide and hotspot guide — built for miombo, floodplain and garden, with or without a network. Built and ready; public launch pending deployment.",
    chips: ["Offline-first", "Photo ID", "Citizen science"],
    image: "/images/showcase/birds-zambia.jpg",
    imageAlt: "Birds of Zambia — every bird in Zambia, identified in your pocket",
    note: "Built — launch pending",
  },
  {
    name: "Toolkit Studio",
    tag: "STUDIO TOOL // INTERNAL",
    body: "Our internal brand and document studio: the UbuntuPlay and Zipangile brand systems, proposal and toolkit generation, and the pipeline board the studio runs on. Password-gated and used by the team every day.",
    chips: ["Brand system", "Document generation", "Internal tool"],
    image: "/images/showcase/toolkit-studio.jpg",
    imageAlt: "Toolkit Studio — brand and document studio",
    note: "Internal — not public",
  },
];

const PUBLICATIONS: Work[] = [
  {
    name: "The Mainstream",
    tag: "PUBLICATION // MAGAZINE",
    body: "Zambia's interactive digital magazine — entertainment, culture and features, published as rich digital editions you read in the browser.",
    chips: ["Digital magazine", "Entertainment desk"],
    image: "/images/showcase/mainstream.jpg",
    imageAlt: "The Mainstream — Zambia's entertainment desk",
    href: "https://mainstream.zipangile.tech",
    hrefLabel: "mainstream.zipangile.tech",
  },
  {
    name: "Daily Zambian",
    tag: "PUBLICATION // NEWS",
    body: "A daily digital newspaper: public-interest reporting from Zambia, published as a fresh edition every day.",
    chips: ["Daily newspaper", "Public-interest reporting"],
    image: "/images/showcase/daily-zambian.jpg",
    imageAlt: "Daily Zambian — public-interest reporting from Zambia",
    href: "https://dailyzambian.zipangile.tech",
    hrefLabel: "dailyzambian.zipangile.tech",
  },
  {
    name: "Young Parent",
    tag: "PUBLICATION // FAMILY",
    body: "A family-life magazine for young parents — practical guidance on raising children, held gently.",
    chips: ["Family magazine", "Parenting guidance"],
    image: "/images/showcase/young-parent.jpg",
    imageAlt: "Young Parent — family life, held gently",
    href: "https://youngparent.zipangile.tech",
    hrefLabel: "youngparent.zipangile.tech",
  },
  {
    name: "The Word",
    tag: "PUBLICATION // CHRISTIAN LIFE",
    body: "A non-denominational Christian-life publication for Zambia — devotionals, testimonies, church and community life, and honest answers for everyday faith. Built and provisioned; public launch at theword.zipangile.tech is pending final deployment and reporting sync, so there is no public link yet.",
    chips: ["Christian life", "Devotionals", "Pre-launch"],
    image: "/images/showcase/the-word.jpg",
    imageAlt: "The Word — Christian life, lived daily",
    note: "Pre-launch — link coming",
  },
];

const NETWORK_TOOLS: Work[] = [
  {
    name: "Ad Studio",
    tag: "NETWORK TOOL // ADVERTISING",
    body: "The advertiser console and ad delivery service for the Mainstream Publishing Network — campaigns across Zilile, Mainstream, Daily Zambian and Young Parent, with budgets, formats and measurement in one place. A network tool, not a public publication.",
    chips: ["Ad delivery", "Campaign console", "Network tool"],
    image: "/images/showcase/ad-studio.jpg",
    imageAlt: "Ad Studio — make every impression count",
    note: "Network tool — advertiser access",
  },
  {
    name: "Publisher Hub",
    tag: "NETWORK TOOL // NEWSROOM",
    body: "The newsroom backbone behind the network: editorial identity, invitations, workflow from pitch to publish, live coverage and magazine editions — one system serving every publication. Internal tool, invitation-only.",
    chips: ["Newsroom workflow", "Editions", "Internal tool"],
    image: "/images/showcase/publisher-hub.jpg",
    imageAlt: "Publisher Hub — one newsroom backbone, distinct public voices",
    note: "Internal — invitation only",
  },
];

const CLIENT_WORK: Work[] = [
  {
    name: "Kindline Care Foundation",
    tag: "CLIENT // CHARITY WEBSITE",
    body: "Website for a Zambian care foundation — programmes, stories and ways to support their work with vulnerable children and families.",
    chips: ["Charity website", "Content-managed"],
    image: "/images/showcase/kindline.jpg",
    imageAlt: "Kindline Care Foundation logo",
    href: "https://kindlinecare.fly.dev",
    hrefLabel: "kindlinecare.fly.dev",
  },
  {
    name: "Mirriam Banda Hope Foundation",
    tag: "CLIENT // FOUNDATION WEBSITE",
    body: "Website for the Mirriam Banda Hope Foundation (MBHF) — real photography, programmes and donation pathways, built from the foundation's own brief and brand guide.",
    chips: ["Foundation website", "Donations-ready"],
    image: "/images/showcase/mbhf.jpg",
    imageAlt: "Mirriam Banda Hope Foundation community photograph",
    href: "https://mbhf-website.fly.dev",
    hrefLabel: "mbhf-website.fly.dev",
  },
  {
    name: "Hermes Drones",
    tag: "CLIENT // WEBSITE + ADMISSIONS",
    body: "Multipage website and admissions suite for a drone training company — course pages, application flow and payments. Currently in demo mode ahead of public launch, so there's no public link yet.",
    chips: ["Multipage website", "Admissions suite", "Pre-launch"],
    image: "/images/showcase/hermes.jpg",
    imageAlt: "Hermes Drones — training and admissions",
    note: "In demo — launching soon",
  },
];

const BRANDS = [
  {
    name: "UbuntuPlay",
    line: "Offline-first education for Zambian classrooms.",
    href: "https://ubuntuplay.zipangile.tech",
  },
  {
    name: "Zilile",
    line: "Zambian and African music streaming.",
    href: "https://zilile.zipangile.tech",
  },
  {
    name: "Mainstream network",
    line: "The Mainstream, Daily Zambian, Young Parent and The Word — one publishing network.",
    href: "https://mainstream.zipangile.tech",
  },
];

function WorkCard({ work, accent }: { work: Work; accent: string }) {
  return (
    <article className="card flex flex-col overflow-hidden">
      {work.image ? (
        <div className="relative aspect-[1200/630] w-full shrink-0">
          <Image
            src={work.image}
            alt={work.imageAlt ?? work.name}
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
      ) : (
        <div
          className="flex aspect-[1200/630] w-full shrink-0 items-center justify-center px-8"
          style={{ background: `linear-gradient(135deg, ${accent}33, #190D2B 70%)` }}
          aria-hidden="true"
        >
          <span className="font-display text-heading text-white">{work.name}</span>
        </div>
      )}
      <div className="flex flex-1 flex-col p-6 sm:p-8">
        <p className="font-mono text-caption tracking-[0.3em] uppercase text-white">
          {work.tag}
        </p>
        <h3 className="font-display text-title text-white mt-4">{work.name}</h3>
        <p className="text-body text-white mt-4 max-w-[66ch]">{work.body}</p>
        <div className="mt-6 flex flex-wrap gap-2" aria-label={`${work.name} highlights`}>
          {work.chips.map((chip) => (
            <span
              key={chip}
              className="chip border border-white/40 px-3 py-1 text-caption font-semibold text-white"
            >
              {chip}
            </span>
          ))}
        </div>
        <div className="mt-auto pt-8">
          {work.href ? (
            <a
              href={work.href}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline-white px-5 text-sm"
            >
              {work.hrefLabel}
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
          ) : (
            <span className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-white">
              <Lock className="w-4 h-4" aria-hidden="true" />
              {work.note}
            </span>
          )}
        </div>
      </div>
    </article>
  );
}

function SectionHead({
  kicker,
  lines,
  intro,
}: {
  kicker: string;
  lines: { text: string; accent?: string; accentColor?: string }[];
  intro: string;
}) {
  return (
    <div className="grid gap-8 lg:grid-cols-3 lg:gap-12 mb-12">
      <div className="lg:col-span-2">
        <p className="font-mono text-caption tracking-[0.3em] uppercase text-white mb-6">
          {kicker}
        </p>
        <CampaignHeadline lines={lines} align="left" className="text-4xl md:text-6xl" />
      </div>
      <p className="text-body md:text-lead text-white max-w-[66ch] lg:pt-16">{intro}</p>
    </div>
  );
}

const ACCENTS = ["#9721FF", "#FF2E9A", "#14B8A6"];

/** Home-page teaser: the three flagship brands + route to the full showcase. */
export function ShowcasePreview() {
  const featured = [PRODUCTS[0], PRODUCTS[1], PUBLICATIONS[0]];
  return (
    <section id="showcase" className="bg-background px-6 py-24 md:py-32">
      <div className="max-w-7xl mx-auto">
        <SectionHead
          kicker="SHOWCASE // BUILT BY ZIPANGILE"
          lines={[
            { text: "WE BUILD IT." },
            { text: "THEN WE", accent: "RUN IT.", accentColor: "#FF2E9A" },
          ]}
          intro="Zipangile is a venture studio: the products below are ours — designed, built and operated by the same team you'd hire. Education, music and publishing, all live."
        />
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featured.map((work, i) => (
            <WorkCard key={work.name} work={work} accent={ACCENTS[i % ACCENTS.length]} />
          ))}
        </div>
        <div className="mt-12">
          <Link href="/showcase" className="btn-brand px-8 py-4 text-body">
            See the full showcase
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}

/** Full /showcase page body: products, sister brands, client work. */
export default function Showcase() {
  return (
    <>
      <section className="bg-background px-6 pt-16 pb-24 md:pb-32">
        <div className="max-w-7xl mx-auto">
          <SectionHead
            kicker="SHOWCASE // PRODUCTS"
            lines={[
              { text: "OUR PRODUCTS," },
              { text: "LIVE AND", accent: "RUNNING.", accentColor: "#9721FF" },
            ]}
            intro="Everything on this page is real and in use. Where a site is public, the card links straight to it; where it isn't — an internal tool, a client still in demo — the card says so plainly."
          />
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {PRODUCTS.map((work, i) => (
              <WorkCard key={work.name} work={work} accent={ACCENTS[i % ACCENTS.length]} />
            ))}
          </div>

          <div className="mt-24">
            <SectionHead
              kicker="SHOWCASE // PUBLISHING NETWORK"
              lines={[
                { text: "THE MAINSTREAM" },
                { text: "", accent: "NETWORK.", accentColor: "#FF2E9A" },
              ]}
              intro="One publishing network, four publications: The Mainstream, Daily Zambian and Young Parent are live below; The Word completes the network."
            />
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {PUBLICATIONS.map((work, i) => (
                <WorkCard key={work.name} work={work} accent={ACCENTS[(i + 1) % ACCENTS.length]} />
              ))}
            </div>
          </div>

          <div className="mt-24">
            <SectionHead
              kicker="SHOWCASE // NETWORK TOOLS"
              lines={[
                { text: "THE TOOLS" },
                { text: "BEHIND IT", accent: "ALL.", accentColor: "#14B8A6" },
              ]}
              intro="The publishing network runs on tools we built ourselves: Ad Studio sells and delivers the advertising, Publisher Hub runs the newsrooms. Network and internal tools — labelled as such, not public publications."
            />
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {NETWORK_TOOLS.map((work, i) => (
                <WorkCard key={work.name} work={work} accent={ACCENTS[(i + 2) % ACCENTS.length]} />
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-surface px-6 py-24 md:py-32">
        <div className="max-w-7xl mx-auto">
          <SectionHead
            kicker="ONE STUDIO // SISTER BRANDS"
            lines={[
              { text: "SISTER BRANDS," },
              { text: "ONE", accent: "STUDIO.", accentColor: "#9721FF" },
            ]}
            intro="UbuntuPlay, Zilile and the Mainstream network are brands built and run under Zipangile Digital Media Services in Lusaka — one team, shared engineering, payments and design systems across every product."
          />
          <div className="grid gap-6 md:grid-cols-3">
            {BRANDS.map((brand) => (
              <a
                key={brand.name}
                href={brand.href}
                target="_blank"
                rel="noopener noreferrer"
                className="card group block p-6 sm:p-8 transition-transform duration-[350ms] ease-out hover:-translate-y-1"
              >
                <h3 className="font-display text-title text-white">{brand.name}</h3>
                <p className="text-body text-white mt-4">{brand.line}</p>
                <span className="mt-8 inline-flex min-h-11 items-center gap-2 text-sm font-semibold uppercase tracking-wider text-white underline underline-offset-4">
                  Visit
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-background px-6 py-24 md:py-32">
        <div className="max-w-7xl mx-auto">
          <SectionHead
            kicker="SHOWCASE // CLIENT WORK"
            lines={[
              { text: "BUILT FOR" },
              { text: "", accent: "CLIENTS.", accentColor: "#FF2E9A" },
            ]}
            intro="Websites and platforms we've designed, built and deployed for clients — charities, foundations and training companies. Live work links out; work still in demo is named, not linked."
          />
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {CLIENT_WORK.map((work, i) => (
              <WorkCard key={work.name} work={work} accent={ACCENTS[i % ACCENTS.length]} />
            ))}
          </div>
          <div className="mt-12 flex flex-col sm:flex-row gap-4">
            <Link href="/quote" className="btn-brand px-8 py-4 text-body">
              Start a build like these
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
            <Link href="/services" className="btn-outline-white px-8 py-4 text-body">
              See services &amp; pricing
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
