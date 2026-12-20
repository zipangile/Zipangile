"use client";

import React from "react";
import Link from "next/link";
import { Mail, Phone } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-divider bg-background px-6 pb-36 pt-16 sm:pb-16">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 mb-12">
          <div>
            <div className="font-mono text-sm font-semibold tracking-[0.3em] text-white mb-4">
              ZIPANGILE
            </div>
            <p className="text-white max-w-[66ch]">
              A venture studio and engineering firm in Lusaka, Zambia — building
              digital products for founders and digital public goods for
              everyone.
            </p>
          </div>

          <div className="flex flex-col gap-2">
            <a
              href="mailto:consult@zipangile.tech"
              className="inline-flex min-h-11 items-center gap-2 text-white"
            >
              <Mail className="w-4 h-4 text-[#FF2E9A]" />
              consult@zipangile.tech
            </a>
            <a
              href="tel:+260976557502"
              className="inline-flex min-h-11 items-center gap-2 text-white"
            >
              <Phone className="w-4 h-4 text-[#FF2E9A]" />
              <span className="tabular-nums">0976 557 502</span>
            </a>
          </div>
        </div>

        <div className="pt-8 border-t border-divider flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-caption font-mono text-white tracking-[0.2em] uppercase">
            Zipangile Digital Media Services &copy; {new Date().getFullYear()} · Lusaka, Zambia
          </div>
          <Link
            href="/showcase"
            className="inline-flex min-h-11 items-center text-caption font-mono text-white tracking-[0.2em] uppercase underline underline-offset-4"
          >
            Showcase
          </Link>
          <Link
            href="/privacy"
            className="inline-flex min-h-11 items-center text-caption font-mono text-white tracking-[0.2em] uppercase underline underline-offset-4"
          >
            Privacy notice
          </Link>
          <Link
            href="/terms"
            className="inline-flex min-h-11 items-center text-caption font-mono text-white tracking-[0.2em] uppercase underline underline-offset-4"
          >
            Terms of use
          </Link>

          <div className="flex items-center gap-2">
            <div className="h-2 w-2 rounded-full bg-[#10B981]" />
            <span className="text-caption font-mono text-white tracking-[0.2em] uppercase">
              Status: Operational
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
