"use client";

import React, { useState, useEffect, useRef } from "react";
import { CalendarCheck, Copy, Loader2, ArrowRight, ReceiptText } from "lucide-react";
import SuccessMark from "./SuccessMark";
import { useToast } from "./Toasts";
import { loadQuote, formatZMW, type SavedQuote } from "../lib/quoteCalculator";
import CampaignHeadline from "./CampaignHeadline";

const SERVICE_OPTIONS = [
  "Tech Consultation — K1,500/hr",
  "Website Development — from K8,000",
  "MVP Development — from K25,000",
  "Custom Platform — quoted per scope",
  "Payment Integration — K5,000 flat",
  "Team Training — K3,000/person/day",
  "Maintenance Retainer — from K2,500/month",
  "Startup Launchpad — K7,500 flat",
  "Not sure yet — help me decide",
];

const HUB_BOOKING_URL = "https://ubuntuplay.zipangile.tech/api/v1/zipangile-booking";

// ?service=<slug> deep-links from the services page pre-select the service dropdown.
const SERVICE_SLUGS: Record<string, string> = {
  "tech-consultation": SERVICE_OPTIONS[0],
  "website-development": SERVICE_OPTIONS[1],
  "mvp-development": SERVICE_OPTIONS[2],
  "custom-platform": SERVICE_OPTIONS[3],
  "payment-integration": SERVICE_OPTIONS[4],
  "team-training": SERVICE_OPTIONS[5],
  "maintenance-retainer": SERVICE_OPTIONS[6],
  "startup-launchpad": SERVICE_OPTIONS[7],
};

type FormState = {
  name: string;
  contact: string;
  service: string;
  date: string;
  notes: string;
};

/* Only what the confirmation panel needs is persisted — never name/notes. */
type Booking = {
  contact: string;
  service: string;
  date: string;
  reference: string;
  createdAt: string;
};

function makeReference() {
  const chars = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";
  const buf = new Uint32Array(6);
  crypto.getRandomValues(buf);
  let s = "";
  for (let i = 0; i < 6; i++) s += chars[buf[i] % chars.length];
  return `ZQ-${s}`;
}

export default function BookingForm() {
  const [form, setForm] = useState<FormState>({
    name: "",
    contact: "",
    service: SERVICE_OPTIONS[0],
    date: "",
    notes: "",
  });
  const [errors, setErrors] = useState<Partial<FormState>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [booking, setBooking] = useState<Booking | null>(null);
  const [quote, setQuote] = useState<SavedQuote | null>(null);
  /* One reference per submission attempt-chain: a retry after a timeout
     reuses it, so the Hub/team can spot a duplicate instead of double-booking. */
  const pendingRef = useRef<string | null>(null);

  const today = new Date().toISOString().split("T")[0];

  useEffect(() => {
    try {
      const saved = localStorage.getItem("zipangile-booking");
      if (saved) {
        const b = JSON.parse(saved) as Partial<Booking>;
        const created = typeof b.createdAt === "string" ? Date.parse(b.createdAt) : NaN;
        if (
          typeof b.contact === "string" && b.contact.length <= 160 &&
          typeof b.service === "string" && SERVICE_OPTIONS.includes(b.service) &&
          typeof b.date === "string" && /^\d{4}-\d{2}-\d{2}$/.test(b.date) &&
          typeof b.reference === "string" && /^ZQ-[A-Z2-9]{6}$/.test(b.reference) &&
          Number.isFinite(created) && Date.now() - created <= 90 * 864e5
        ) {
          setBooking(b as Booking);
        } else {
          localStorage.removeItem("zipangile-booking");
        }
      }
    } catch {
      /* ignore */
    }
    setQuote(loadQuote());
    const onQuote = (e: Event) => setQuote((e as CustomEvent<SavedQuote>).detail);
    window.addEventListener("zipangile:quote-ready", onQuote);
    // Deep-link: /book?service=<slug> pre-selects the matching service option.
    try {
      const svc = new URLSearchParams(window.location.search).get("service");
      if (svc && SERVICE_SLUGS[svc]) {
        setForm((f) => ({ ...f, service: SERVICE_SLUGS[svc] }));
      }
    } catch {
      /* ignore */
    }
    return () => window.removeEventListener("zipangile:quote-ready", onQuote);
  }, []);

  const toast = useToast();

  // Errors appear after blur, never while typing (reel 17). While typing
  // we only clear an existing error once the value becomes valid.
  function fieldError(k: keyof FormState, value: string): string | undefined {
    if (k === "name" && !value.trim()) return "Please tell us your name.";
    if (k === "contact") {
      if (!value.trim()) return "We need an email or phone number to confirm.";
      if (
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim()) &&
        !/^\+?[0-9\s-]{9,15}$/.test(value.trim())
      )
        return "That doesn't look like an email or phone number.";
    }
    if (k === "date") {
      if (!value) return "Pick a preferred date.";
      if (value < today) return "That date is in the past.";
    }
    return undefined;
  }

  const set = (k: keyof FormState) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const value = e.target.value;
    setForm((f) => ({ ...f, [k]: value }));
    setErrors((er) =>
      er[k] ? { ...er, [k]: fieldError(k, value) } : er
    );
  };

  const blur = (k: keyof FormState) => () => {
    setErrors((er) => ({ ...er, [k]: fieldError(k, form[k]) }));
  };

  function validate(): boolean {
    const er: Partial<FormState> = {};
    (Object.keys(form) as (keyof FormState)[]).forEach((k) => {
      const msg = fieldError(k, form[k]);
      if (msg) er[k] = msg;
    });
    setErrors(er);
    return Object.keys(er).length === 0;
  }

  async function copyReference(ref: string) {
    try {
      await navigator.clipboard.writeText(ref);
      toast({ title: "Reference copied", sub: ref });
    } catch {
      toast({ title: "Copy failed", sub: `Your reference is ${ref}` });
    }
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;
    setSubmitting(true);
    setSubmitError(null);
    const notesWithQuote =
      quote && !form.notes.includes(quote.reference)
        ? `[Quote ${quote.reference}: ${quote.breakdown.baseLabel}, ${formatZMW(quote.breakdown.low)}–${formatZMW(quote.breakdown.high)}] ${form.notes}`.trim()
        : form.notes;
    const reference = pendingRef.current ?? (pendingRef.current = makeReference());
    try {
      // The Hub wakes from sleep on first traffic — allow a generous timeout.
      const ctrl = new AbortController();
      const timer = setTimeout(() => ctrl.abort(), 60000);
      const resp = await fetch(HUB_BOOKING_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name.trim().slice(0, 120),
          contact: form.contact.trim().slice(0, 160),
          service: SERVICE_OPTIONS.includes(form.service) ? form.service : SERVICE_OPTIONS[0],
          date: form.date,
          notes: notesWithQuote.slice(0, 2000),
          reference,
        }),
        signal: ctrl.signal,
      }).finally(() => clearTimeout(timer));
      const data = await resp.json().catch(() => ({}));
      if (!resp.ok || !data.ok) {
        throw new Error(
          (typeof data.error === "string" && data.error.slice(0, 300)) ||
            "The booking service didn't respond. Please try again."
        );
      }
      pendingRef.current = null;
      const b: Booking = {
        contact: form.contact.trim(),
        service: form.service,
        date: form.date,
        /* external response is untrusted: only accept the expected format */
        reference:
          typeof data.reference === "string" && /^ZQ-[A-Z2-9]{6}$/.test(data.reference)
            ? data.reference
            : reference,
        createdAt: new Date().toISOString(),
      };
      try {
        localStorage.setItem("zipangile-booking", JSON.stringify(b));
      } catch {
        /* ignore */
      }
      setBooking(b);
    } catch (err) {
      const msg =
        err instanceof Error && err.name === "AbortError"
          ? "The request timed out — the server may be waking up. Please try again in a few seconds."
          : err instanceof Error
            ? err.message
            : "Something went wrong. Please try again.";
      setSubmitError(msg);
    } finally {
      setSubmitting(false);
    }
  }

  // Confirmation emails are sent by the booking service now that the form
  // posts to the Hub — no manual "confirm via email" step needed.

  const inputCls = "field px-4 py-3";
  const labelCls = "field-label";

  return (
    <section id="booking" className="relative bg-background px-6 py-24 md:py-32">
      <div className="max-w-4xl mx-auto">
        <div className="mb-12 text-center md:mb-16">
          <p className="mb-4 font-mono text-caption uppercase tracking-[0.3em] text-[#3B82F6]">
            BOOKING
          </p>
          <CampaignHeadline
            align="center"
            lines={[
              { text: "BOOK A" },
              { text: "", accent: "CONSULTATION.", accentColor: "#3B82F6" },
            ]}
            className="text-3xl md:text-6xl"
          />
          <p className="mx-auto mt-8 max-w-[66ch] text-body text-white md:text-lead">
            Pick a service and a date that suits you. We confirm the slot
            within two working days, then send a payment link — mobile money or
            card. No payment is taken until your slot is confirmed.
          </p>
        </div>

        {booking ? (
          <div className="rounded-3xl bg-[#9721FF] p-8 text-center shadow-lg md:p-12">
            <SuccessMark className="mx-auto mb-6 h-16 w-16 text-white" label="Booking received" />
            <h3 className="mb-4 text-title font-semibold tracking-tight text-white md:text-heading">
              Booking received.
            </h3>
            <p className="mx-auto mb-8 max-w-[66ch] text-white">
              Your reference is{" "}
              <span className="font-mono tracking-wider text-white">{booking.reference}</span>.
              We&apos;ll confirm <strong className="font-semibold tabular-nums">{booking.date}</strong>{" "}
              for <strong className="font-semibold">{booking.service.split(" — ")[0]}</strong>{" "}
              within two working days at <strong className="font-semibold">{booking.contact}</strong>.
            </p>
            {/* Visible status: a timeline, not a toast (reel 20) */}
            <ol className="mx-auto mb-8 flex max-w-xl flex-col gap-2 text-left">
              {[
                "Request received — you are here",
                "We confirm your slot within two working days",
                "Payment link sent — mobile money or card, only after confirmation",
              ].map((step, i) => (
                <li key={step} className="flex items-center gap-4 text-white">
                  <span
                    aria-hidden="true"
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full font-mono text-sm tabular-nums ${
                      i === 0 ? "bg-white font-semibold text-[#9721FF]" : "border border-white/55"
                    }`}
                  >
                    {i + 1}
                  </span>
                  {step}
                </li>
              ))}
            </ol>
            <button
              type="button"
              onClick={() => copyReference(booking.reference)}
              className="btn-outline-white mb-8 px-6 py-3 text-body"
            >
              <Copy className="h-4 w-4" />
              Copy reference {booking.reference}
            </button>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <p className="font-mono text-caption uppercase tracking-[0.15em] text-white">
                {/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(booking.contact)
                  ? "A confirmation is on its way — check your inbox"
                  : `We'll reach out to you at ${booking.contact}`}
              </p>
              <button
                onClick={() => {
                  try {
                    localStorage.removeItem("zipangile-booking");
                  } catch {
                    /* ignore */
                  }
                  setBooking(null);
                  setForm({ name: "", contact: "", service: SERVICE_OPTIONS[0], date: "", notes: "" });
                }}
                className="inline-flex min-h-11 items-center font-mono text-sm uppercase tracking-wider text-white underline underline-offset-4"
              >
                Make another booking
              </button>
            </div>
          </div>
        ) : (
          <form
            onSubmit={onSubmit}
            className={`card border-t-4 border-t-[#3B82F6] p-8 md:p-12 ${submitError ? "shake" : ""}`}
            noValidate
          >
            {quote && (
              <div className="mb-8 flex items-center gap-4 rounded-lg border border-divider bg-background px-6 py-4">
                <ReceiptText className="w-5 h-5 text-white shrink-0" />
                <div className="text-sm">
                  <span className="font-mono tracking-wider text-white">{quote.reference}</span>
                  <span className="text-white">
                    {" "}· {quote.breakdown.baseLabel} · {formatZMW(quote.breakdown.low)}–
                    {formatZMW(quote.breakdown.high)} — attached to this booking.
                  </span>
                </div>
              </div>
            )}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div>
                <label htmlFor="bk-name" className={labelCls}>
                  Your name *
                </label>
                <input
                  id="bk-name"
                  type="text"
                  autoComplete="name"
                  value={form.name}
                  onChange={set("name")}
                  onBlur={blur("name")}
                  aria-invalid={errors.name ? true : undefined}
                  aria-describedby={errors.name ? "bk-name-error" : undefined}
                  placeholder="e.g. Chanda Mwila"
                  maxLength={120}
                  className={inputCls}
                />
                {errors.name && (
                  <p id="bk-name-error" className="field-error">{errors.name}</p>
                )}
              </div>
              <div>
                <label htmlFor="bk-contact" className={labelCls}>
                  Email or phone *
                </label>
                <input
                  id="bk-contact"
                  type="text"
                  inputMode="email"
                  autoComplete="email"
                  value={form.contact}
                  onChange={set("contact")}
                  onBlur={blur("contact")}
                  aria-invalid={errors.contact ? true : undefined}
                  aria-describedby={errors.contact ? "bk-contact-error" : undefined}
                  placeholder="you@example.com or 0977 123 456"
                  maxLength={160}
                  className={inputCls}
                />
                {errors.contact && (
                  <p id="bk-contact-error" className="field-error">{errors.contact}</p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div>
                <label htmlFor="bk-service" className={labelCls}>
                  Service *
                </label>
                <select
                  id="bk-service"
                  value={form.service}
                  onChange={set("service")}
                  className={`${inputCls} appearance-none tabular-nums`}
                >
                  {SERVICE_OPTIONS.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="bk-date" className={labelCls}>
                  Preferred date *
                </label>
                <input
                  id="bk-date"
                  type="date"
                  value={form.date}
                  min={today}
                  onChange={set("date")}
                  onBlur={blur("date")}
                  aria-invalid={errors.date ? true : undefined}
                  aria-describedby={errors.date ? "bk-date-error" : undefined}
                  className={`${inputCls} tabular-nums [color-scheme:dark]`}
                />
                {errors.date && (
                  <p id="bk-date-error" className="field-error">{errors.date}</p>
                )}
              </div>
            </div>

            <div className="mb-8">
              <label htmlFor="bk-notes" className={labelCls}>
                What are you working on? <span className="normal-case tracking-normal">(optional)</span>
              </label>
              <textarea
                id="bk-notes"
                value={form.notes}
                onChange={set("notes")}
                rows={4}
                placeholder="A sentence or two about your idea, problem, or what you'd like the session to cover."
                maxLength={2000}
                className={`${inputCls} resize-y`}
              />
            </div>

            <p className="text-sm text-white/80">We use these details only to respond to and prepare for your booking, as explained in our <a href="/privacy" className="underline underline-offset-4">privacy notice</a>.</p>
              <button
              type="submit"
              disabled={submitting}
              className="btn-brand w-full px-8 py-4 text-lead disabled:opacity-60"
            >
              {submitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Saving your booking…
                </>
              ) : (
                <>
                  <CalendarCheck className="w-4 h-4" />
                  Request booking
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>

            {submitError && (
              <p className="field-error mt-4 text-center" role="alert">
                {submitError}
              </p>
            )}

            <p className="mt-6 text-center font-mono text-caption uppercase tracking-[0.15em] text-white">
              No payment now — we confirm first, then send a payment link
            </p>
          </form>
        )}
      </div>
    </section>
  );
}
