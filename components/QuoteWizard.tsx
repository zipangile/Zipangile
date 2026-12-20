"use client";

import React, { useState, useEffect } from "react";
import CampaignHeadline from "./CampaignHeadline";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Sparkles,
  CalendarCheck,
  Rocket,
  Lightbulb,
  LayoutGrid,
  Clock3,
  ReceiptText,
  Copy,
} from "lucide-react";
import { useToast } from "./Toasts";
import {
  CATEGORIES,
  FEATURES,
  TIMELINES,
  calculateQuote,
  formatZMW,
  saveQuote,
  type ProjectCategory,
  type Timeline,
  type SavedQuote,
} from "../lib/quoteCalculator";

const STEPS = [
  { id: 0, label: "Your idea", icon: Lightbulb },
  { id: 1, label: "Features", icon: LayoutGrid },
  { id: 2, label: "Timeline", icon: Clock3 },
  { id: 3, label: "Your quote", icon: ReceiptText },
];

// ?service=<slug> deep-links from the services page pre-select the project category.
const SERVICE_TO_CATEGORY: Record<string, ProjectCategory> = {
  website: "website",
  "website-development": "website",
  mvp: "mvp",
  "mvp-development": "mvp",
  "custom-platform": "custom-platform",
  "custom-platforms": "custom-platform",
  other: "other",
};

function scrollToBooking() {
  // Multi-page: booking lives at /book — quote is already saved to localStorage
  window.location.href = "/book";
}

/** Count-up for the quote total: ease-out 350ms, tabular so digits never jitter. */
function useCountUp(target: number, active: boolean): number {
  const [value, setValue] = useState(target);
  useEffect(() => {
    if (!active) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setValue(target);
      return;
    }
    const start = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / 350);
      const eased = 1 - Math.pow(1 - t, 3);
      setValue(Math.round(target * eased));
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, active]);
  return value;
}

export default function QuoteWizard({ standalone = false }: { standalone?: boolean }) {
  const toast = useToast();
  const [step, setStep] = useState(0);
  const [idea, setIdea] = useState("");
  const [category, setCategory] = useState<ProjectCategory>("mvp");
  const [featureIds, setFeatureIds] = useState<string[]>([]);
  const [timeline, setTimeline] = useState<Timeline>("standard");
  const [quote, setQuote] = useState<SavedQuote | null>(null);
  const [ideaError, setIdeaError] = useState(false);

  // Deep-link: /quote?service=<slug> pre-selects the matching project category.
  useEffect(() => {
    try {
      const svc = new URLSearchParams(window.location.search).get("service");
      if (svc && SERVICE_TO_CATEGORY[svc]) setCategory(SERVICE_TO_CATEGORY[svc]);
    } catch {
      /* ignore */
    }
  }, []);

  const toggleFeature = (id: string) =>
    setFeatureIds((ids) => (ids.includes(id) ? ids.filter((x) => x !== id) : [...ids, id]));

  const canNext = () => {
    if (step === 0) return idea.trim().length >= 10;
    return true;
  };

  const next = () => {
    if (step === 0 && !canNext()) {
      setIdeaError(true);
      return;
    }
    setIdeaError(false);
    if (step === 2) {
      const breakdown = calculateQuote(category, featureIds, timeline);
      const saved = saveQuote({ idea: idea.trim(), category, featureIds, timeline, breakdown });
      setQuote(saved);
      toast({
        title: "Quote saved",
        sub: `${saved.reference} — it attaches to your booking automatically.`,
      });
    }
    setStep((s) => Math.min(s + 1, 3));
  };

  const back = () => setStep((s) => Math.max(s - 1, 0));

  const breakdown = quote?.breakdown ?? calculateQuote(category, featureIds, timeline);
  const animatedLow = useCountUp(breakdown.low, step === 3);
  const animatedHigh = useCountUp(breakdown.high, step === 3);

  async function copyReference() {
    if (!quote) return;
    try {
      await navigator.clipboard.writeText(quote.reference);
      toast({ title: "Reference copied", sub: quote.reference });
    } catch {
      toast({ title: "Copy failed", sub: `Your reference is ${quote.reference}` });
    }
  }

  return (
    <section id="quote" className="relative bg-background px-6 py-24 md:py-32">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <p className="mb-4 font-mono text-caption uppercase tracking-[0.3em] text-[#FFB800]">
            IDEA → QUOTE
          </p>
          <CampaignHeadline
            align="center"
            lines={[
              { text: "WHAT WOULD IT COST" },
              { text: "TO", accent: "BUILD", accentColor: "#FF2E9A" },
              { text: "YOUR IDEA?" },
            ]}
            className="text-3xl md:text-6xl max-w-4xl mx-auto"
          />
          <p className="mx-auto mt-8 max-w-[66ch] text-body text-white md:text-lead">
            Walk through your idea in under a minute and get an instant,
            itemized estimate. No account, no sales call, no waiting.
          </p>
        </div>

        {/* Progress */}
        <div className="chip-row mb-12 items-center justify-start pb-2 sm:justify-center" aria-label="Quote progress">
          {STEPS.map((s, i) => {
            const Icon = s.icon;
            const active = i === step;
            const done = i < step;
            return (
              <React.Fragment key={s.id}>
                <button
                  type="button"
                  onClick={() => i < step && setStep(i)}
                  disabled={i > step}
                  aria-current={active ? "step" : undefined}
                  aria-label={`Step ${i + 1}: ${s.label}${done ? " (done)" : ""}`}
                  className={`chip min-h-11 shrink-0 border px-4 py-2 ${
                    active
                      ? "border-[#9721FF] bg-[#9721FF] text-white"
                      : done
                        ? "border-white/55 text-white cursor-pointer"
                        : "border-white/40 text-white"
                  }`}
                >
                  {done ? (
                    <Check className="w-3.5 h-3.5" />
                  ) : (
                    <Icon className="w-3.5 h-3.5" />
                  )}
                  <span className="font-mono text-caption uppercase tracking-[0.15em]">
                    {s.label}
                  </span>
                </button>
                {i < STEPS.length - 1 && (
                  <div aria-hidden="true" className={`h-px w-4 shrink-0 md:w-10 ${done ? "bg-white" : "bg-white/20"}`} />
                )}
              </React.Fragment>
            );
          })}
        </div>

        {/* Card */}
        <div className="card min-h-[30rem] border-t-4 border-t-[#9721FF] p-6 md:p-12">
          <div key={step} className="step-fade">
            {step === 0 && (
              <div>
                <h3 className="font-display mb-2 text-title text-white md:text-heading">
                  Tell us the idea.
                </h3>
                <p className="mb-8 text-white">
                  A few sentences is plenty — what it does, who it&apos;s for.
                </p>
                <label htmlFor="quote-idea" className="field-label">
                  Your idea
                </label>
                <textarea
                  id="quote-idea"
                  value={idea}
                  onChange={(e) => {
                    setIdea(e.target.value);
                    if (e.target.value.trim().length >= 10) setIdeaError(false);
                  }}
                  onBlur={() => {
                    if (idea.trim().length > 0 && idea.trim().length < 10)
                      setIdeaError(true);
                  }}
                  aria-invalid={ideaError ? true : undefined}
                  aria-describedby={ideaError ? "quote-idea-error" : undefined}
                  rows={5}
                  placeholder="e.g. A mobile app where farmers in Eastern Province list their produce and buyers place orders for delivery…"
                  className="field mb-2 resize-y px-4 py-4"
                />
                {ideaError && (
                  <p id="quote-idea-error" className="field-error mb-4">
                    Give us at least a sentence or two so the estimate means something.
                  </p>
                )}
                <p id="quote-category-label" className="mb-4 mt-8 font-mono text-caption uppercase tracking-[0.2em] text-white">
                  What best describes it?
                </p>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2" role="group" aria-labelledby="quote-category-label">
                  {CATEGORIES.map((c) => (
                    <button
                      type="button"
                      key={c.id}
                      aria-pressed={category === c.id}
                      onClick={() => setCategory(c.id)}
                      className={`min-h-11 rounded-lg border p-4 text-left ${
                        category === c.id
                          ? "border-[#9721FF] bg-[#9721FF]"
                          : "border-white/40 bg-background"
                      }`}
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span className="font-semibold text-white">{c.label}</span>
                        <span className="whitespace-nowrap font-mono text-sm tabular-nums text-white">
                          {formatZMW(c.base)}+
                        </span>
                      </div>
                      <p className="text-sm text-white">{c.blurb}</p>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {step === 1 && (
              <div>
                <h3 className="font-display mb-2 text-title text-white md:text-heading">
                  Pick your features.
                </h3>
                <p className="mb-8 text-white">
                  Tap everything your idea needs. Prices update live.
                </p>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {FEATURES.map((f) => {
                    const on = featureIds.includes(f.id);
                    return (
                      <button
                        type="button"
                        key={f.id}
                        aria-pressed={on}
                        onClick={() => toggleFeature(f.id)}
                        className={`min-h-11 rounded-lg border p-4 text-left ${
                          on
                            ? "border-[#FF2E9A] bg-[#FF2E9A]"
                            : "border-white/40 bg-background"
                        }`}
                      >
                        <div className="flex items-center justify-between mb-1">
                          <span className="flex items-center gap-2 font-semibold text-white">
                            <span
                              className={`w-4 h-4 rounded-md border flex items-center justify-center ${
                                on ? "bg-white border-white" : "border-white/40"
                              }`}
                            >
                              {on && <Check className="w-3 h-3 text-[#FF2E9A]" />}
                            </span>
                            {f.label}
                          </span>
                          <span className="whitespace-nowrap font-mono text-sm tabular-nums text-white">
                            +{formatZMW(f.price)}
                          </span>
                        </div>
                        <p className="pl-6 text-sm text-white">{f.hint}</p>
                      </button>
                    );
                  })}
                </div>
                <p className="mt-6 text-right font-mono text-body tabular-nums text-white" aria-live="polite">
                  Features subtotal: {formatZMW(breakdown.featuresTotal)}
                </p>
              </div>
            )}

            {step === 2 && (
              <div>
                <h3 className="font-display mb-2 text-title text-white md:text-heading">
                  How fast do you need it?
                </h3>
                <p className="mb-8 text-white">
                  Speed costs. Patience saves.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {TIMELINES.map((t) => (
                    <button
                      type="button"
                      key={t.id}
                      aria-pressed={timeline === t.id}
                      onClick={() => setTimeline(t.id)}
                      className={`min-h-11 rounded-lg border p-6 text-center ${
                        timeline === t.id
                          ? "border-[#14B8A6] bg-[#14B8A6]"
                          : "border-white/40 bg-background"
                      }`}
                    >
                      <p className="font-display mb-2 text-lead text-white">{t.label}</p>
                      <p className="mb-4 tabular-nums text-white">{t.detail}</p>
                      <p className="font-mono tabular-nums text-white">
                        ×{t.multiplier.toFixed(1)}
                      </p>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="text-center">
                <div className="chip mb-8 max-w-full overflow-x-auto border border-white/40 px-4 py-2 font-mono text-caption uppercase tracking-[0.25em] text-white">
                  <Sparkles className="w-3.5 h-3.5" />
                  Your scoped quote · {quote?.reference ?? "—"}
                </div>

                <p className="mb-4 font-mono text-caption uppercase tracking-[0.2em] text-white">
                  Indicative estimate
                </p>
                <p className="font-display mb-2 text-5xl tabular-nums text-white md:text-7xl">
                  {formatZMW(animatedLow)} – {formatZMW(animatedHigh)}
                </p>
                <p className="mb-12 tabular-nums text-white">
                  Most similar builds land near{" "}
                  <span className="font-semibold text-white">{formatZMW(breakdown.total)}</span>
                </p>

                <div className="mx-auto mb-12 max-w-xl rounded-lg border border-divider bg-background p-6 text-left">
                  <div className="flex justify-between text-sm py-2 border-b border-divider">
                    <span className="text-white">{breakdown.baseLabel} — base</span>
                    <span className="font-mono tabular-nums text-white">{formatZMW(breakdown.base)}</span>
                  </div>
                  {breakdown.features.map((f) => (
                    <div key={f.label} className="flex justify-between text-sm py-2 border-b border-divider">
                      <span className="text-white">{f.label}</span>
                      <span className="font-mono tabular-nums text-white">+{formatZMW(f.price)}</span>
                    </div>
                  ))}
                  <div className="flex justify-between text-sm py-2 border-b border-divider">
                    <span className="text-white">{breakdown.timelineLabel} timeline</span>
                    <span className="font-mono tabular-nums text-white">×{breakdown.multiplier.toFixed(1)}</span>
                  </div>
                  <div className="flex justify-between text-sm py-2">
                    <span className="text-white">Range (±15%)</span>
                    <span className="font-mono tabular-nums text-white">
                      {formatZMW(breakdown.low)} – {formatZMW(breakdown.high)}
                    </span>
                  </div>
                </div>

                <p className="mb-8 font-mono text-caption uppercase tracking-[0.15em] text-white">
                  Indicative estimate — final scope confirmed in consultation
                </p>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                  <button
                    type="button"
                    onClick={scrollToBooking}
                    className="btn-brand px-8 py-4 text-lead"
                  >
                    <CalendarCheck className="w-4 h-4" />
                    Book a consultation
                  </button>
                  <button
                    type="button"
                    onClick={scrollToBooking}
                    className="btn-outline-white px-8 py-4 text-body"
                  >
                    <Rocket className="w-4 h-4" />
                    Start my build
                  </button>
                </div>
                {quote && (
                  <button
                    type="button"
                    onClick={copyReference}
                    className="mt-8 inline-flex min-h-11 items-center gap-2 font-mono text-sm uppercase tracking-wider text-white underline underline-offset-4"
                  >
                    <Copy className="h-4 w-4" />
                    Copy reference {quote.reference}
                  </button>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Nav */}
        <div className="flex items-center justify-between mt-8">
          <button
            type="button"
            onClick={back}
            disabled={step === 0}
            className="inline-flex min-h-11 items-center gap-2 px-2 text-white disabled:opacity-60"
          >
            <ArrowLeft className="w-4 h-4" />
            Back
          </button>
          {step < 3 ? (
            <button
              type="button"
              onClick={next}
              className="btn-brand px-8 py-4 text-body"
            >
              {step === 2 ? "See my quote" : "Continue"}
              <ArrowRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              type="button"
              onClick={() => {
                setStep(0);
                setQuote(null);
              }}
              className="inline-flex min-h-11 items-center px-2 font-mono text-sm uppercase tracking-wider text-white"
            >
              Start over
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
