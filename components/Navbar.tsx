"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, X } from "lucide-react";

// Hick's law: four links + the CTA keeps the choice set at five.
const LINKS = [
  { label: "Showcase", href: "/showcase" },
  { label: "Quote", href: "/quote" },
  { label: "Services", href: "/services" },
  { label: "Book", href: "/book" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background border-b border-divider">
      <div className="max-w-7xl mx-auto px-6 h-[4.5rem] flex items-center justify-between">
        <Link
          href="/"
          onClick={() => setOpen(false)}
          className="font-display text-lead text-white tracking-wide shrink-0 inline-flex min-h-11 items-center"
        >
          Zipangile
        </Link>

        <nav className="hidden md:flex items-center gap-8" aria-label="Primary">
          {LINKS.map((l) => {
            const active = pathname === l.href;
            return (
              <Link
                key={l.href}
                href={l.href}
                aria-current={active ? "page" : undefined}
                className={`inline-flex min-h-11 items-center text-caption font-mono tracking-[0.2em] uppercase text-white ${
                  active ? "underline underline-offset-8 decoration-[#9721FF] decoration-2" : ""
                }`}
              >
                {l.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="/quote"
            className="btn-brand text-sm tracking-wide px-4 sm:px-6"
          >
            Start a build
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            className="md:hidden w-11 h-11 flex items-center justify-center text-white shrink-0"
          >
            {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile menu — simple flat dropdown, no animation */}
      {open && (
        <nav className="md:hidden border-t border-divider bg-background px-6 py-2" aria-label="Mobile">
          {LINKS.map((l) => {
            const active = pathname === l.href;
            return (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                aria-current={active ? "page" : undefined}
                className={`flex min-h-11 items-center py-4 text-sm font-mono tracking-[0.2em] uppercase text-white border-b border-divider last:border-0 ${
                  active ? "underline underline-offset-8 decoration-[#9721FF] decoration-2" : ""
                }`}
              >
                {l.label}
              </Link>
            );
          })}
        </nav>
      )}
    </header>
  );
}
