"use client";

import React, { useState, useRef } from "react";
import { ArrowRight, Copy, Loader2, Handshake } from "lucide-react";
import SuccessMark from "./SuccessMark";
import { useToast } from "./Toasts";
import CampaignHeadline from "./CampaignHeadline";

const EQUITY_APPLICATION_URL =
  "https://ubuntuplay.zipangile.tech/api/v1/zipangile-equity-application";

const STAGES = [
  { id: "idea", label: "Idea stage", hint: "You have the vision, nothing built yet" },
  { id: "mvp", label: "MVP built", hint: "Something working, not yet launched" },
  { id: "launched", label: "Launched", hint: "Live with users, pre-revenue or early" },
  { id: "revenue", label: "Revenue", hint: "Paying customers, growing" },
];

type FormState = {
  name: string;
  contact: string;
  startup: string;
  website: string;
  stage: string;
  pitch: string;
  traction: string;
  needs: string;
  deck: string;
  notes: string;
};

function makeReference() {
  const chars = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";
  const buf = new Uint32Array(6);
  crypto.getRandomValues(buf);
  let s = "";
  for (let i = 0; i < 6; i++) s += chars[buf[i] % chars.length];
  return `ZA-${s}`;
}

const isHttpUrl = (v: string) => {
  try {
    const u = new URL(v);
    return u.protocol === "https:" || u.protocol === "http:";
  } catch {
    return false;
  }
};

export default function EquityApplicationForm() {
  const [form, setForm] = useState<FormState>({
    name: "",
    contact: "",
    startup: "",
    website: "",
    stage: "",
    pitch: "",
    traction: "",
    needs: "",
    deck: "",
    notes: "",
  });
  const [errors, setErrors] = useState<Partial<FormState>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [reference, setReference] = useState<string | null>(null);
  const pendingRef = useRef<string | null>(null);

  const toast = useToast();

  // Errors appear after blur, never while typing (reel 17).
  function fieldError(k: keyof FormState, value: string): string | undefined {
    if (k === "name" && !value.trim()) return "Please tell us your name.";
    if (k === "contact") {
      if (!value.trim()) return "We need an email or phone number.";
      if (
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim()) &&
        !/^\+?[0-9\s-]{9,15}$/.test(value.trim())
      )
        return "That doesn't look like an email or phone number.";
    }
    if (k === "startup" && !value.trim()) return "What is your startup called?";
    if (k === "stage" && !value) return "Pick the stage that fits best.";
    if (k === "pitch" && value.trim().length < 30)
      return "Give us a few sentences so we can take you seriously.";
    if (k === "needs" && !value.trim())
      return "Tell us what you need from Zipangile.";
    if ((k === "website" || k === "deck") && value.trim() && !isHttpUrl(value.trim()))
      return "Please paste a full http(s) link.";
    return undefined;
  }

  const set =
    (k: keyof FormState) =>
    (
      e: React.ChangeEvent<
        HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
      >
    ) => {
      const value = e.target.value;
      setForm((f) => ({ ...f, [k]: value }));
      setErrors((er) => (er[k] ? { ...er, [k]: fieldError(k, value) } : er));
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

  async function copyReference() {
    if (!reference) return;
    try {
      await navigator.clipboard.writeText(reference);
      toast({ title: "Reference copied", sub: reference });
    } catch {
      toast({ title: "Copy failed", sub: `Your reference is ${reference}` });
    }
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;
    setSubmitting(true);
    setSubmitError(null);
    const ref = pendingRef.current ?? (pendingRef.current = makeReference());
    try {
      const ctrl = new AbortController();
      const timer = setTimeout(() => ctrl.abort(), 60000);
      const resp = await fetch(EQUITY_APPLICATION_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name.trim().slice(0, 120),
          contact: form.contact.trim().slice(0, 160),
          startup: form.startup.trim().slice(0, 160),
          website: form.website.trim().slice(0, 500),
          stage: STAGES.some((s) => s.id === form.stage) ? form.stage : "",
          pitch: form.pitch.trim().slice(0, 4000),
          traction: form.traction.trim().slice(0, 2000),
          needs: form.needs.trim().slice(0, 2000),
          deck: form.deck.trim().slice(0, 500),
          notes: form.notes.trim().slice(0, 2000),
          reference: ref,
        }),
        signal: ctrl.signal,
      }).finally(() => clearTimeout(timer));
      const data = await resp.json().catch(() => ({}));
      if (!resp.ok || !data.ok) {
        throw new Error(
          (typeof data.error === "string" && data.error.slice(0, 300)) ||
            "The application service didn't respond. Please try again."
        );
      }
      pendingRef.current = null;
      setReference(
        typeof data.reference === "string" && /^ZA-[A-Z2-9]{6}$/.test(data.reference)
          ? data.reference
          : ref
      );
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

  const inputCls = "field px-4 py-3";
  const labelCls = "field-label";
  const errCls = "field-error";

  if (reference) {
    return (
      <section className="relative bg-background px-6 py-24 md:py-32">
        <div className="mx-auto max-w-2xl text-center">
          <SuccessMark className="mx-auto mb-8 h-16 w-16 text-[#14B8A6]" label="Application received" />
          <p className="mb-4 font-mono text-caption uppercase tracking-[0.3em] text-[#14B8A6]">
            APPLICATION RECEIVED
          </p>
          <h2 className="font-display mb-6 text-heading text-white md:text-display">
            Thanks, {form.name.split(" ")[0]}.
          </h2>
          <p className="mb-4 text-white">
            Your equity partnership application for{" "}
            <strong>{form.startup}</strong> is with us. Your reference is{" "}
            <span className="font-mono text-[#14B8A6]">{reference}</span>.
          </p>
          <p className="mb-8 text-white">
            We read every application personally. If there is a fit, we will
            invite you to a founder conversation — usually within two weeks.
          </p>
          <button
            type="button"
            onClick={copyReference}
            className="btn-outline-white px-6 py-3 text-body"
          >
            <Copy className="h-4 w-4" />
            Copy reference {reference}
          </button>
        </div>
      </section>
    );
  }

  return (
    <section id="apply" className="relative bg-background px-6 py-24 md:py-32">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-12">
          <p className="mb-4 font-mono text-caption uppercase tracking-[0.3em] text-[#14B8A6]">
            EQUITY PARTNERSHIP
          </p>
          <CampaignHeadline
            align="center"
            lines={[
              { text: "LET'S BUILD" },
              { text: "IT", accent: "TOGETHER.", accentColor: "#14B8A6" },
            ]}
            className="text-3xl md:text-6xl max-w-3xl mx-auto"
          />
          <p className="mx-auto mt-8 max-w-[66ch] text-body text-white md:text-lead">
            A small number of partnerships each year where we take a stake and
            build with you long-term. Tell us about your startup — if there is
            a fit, we will invite you to a founder conversation.
          </p>
        </div>

        {/* Process */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-12">
          {[
            { n: "01", t: "You apply", d: "The form below — ten minutes, honest answers." },
            { n: "02", t: "We review", d: "Every application read by a person, not a filter." },
            { n: "03", t: "We talk", d: "Founder conversation, then a decision in ~2 weeks." },
          ].map((s) => (
            <div
              key={s.n}
              className="card border-t-4 border-t-[#14B8A6] p-6"
            >
              <p className="mb-2 font-mono text-caption tabular-nums tracking-[0.2em] text-[#14B8A6]">
                STEP {s.n}
              </p>
              <p className="mb-2 font-semibold text-white">{s.t}</p>
              <p className="text-white">{s.d}</p>
            </div>
          ))}
        </div>

        <form
          onSubmit={onSubmit}
          noValidate
          className={`card border-t-4 border-t-[#14B8A6] p-6 md:p-12 ${submitError ? "shake" : ""}`}
        >
          {/* Founder */}
          <p className="mb-6 font-mono text-caption uppercase tracking-[0.25em] text-[#14B8A6]">
            The founder
          </p>
          <div className="mb-12 grid grid-cols-1 gap-6 md:grid-cols-2">
            <div>
              <label htmlFor="eq-name" className={labelCls}>
                Your name *
              </label>
              <input
                id="eq-name"
                className={inputCls}
                value={form.name}
                onChange={set("name")}
                onBlur={blur("name")}
                aria-invalid={errors.name ? true : undefined}
                aria-describedby={errors.name ? "eq-name-error" : undefined}
                placeholder="e.g. Mutinta Phiri"
                maxLength={120}
                autoComplete="name"
              />
              {errors.name && (
                  <p id="eq-name-error" className={errCls}>{errors.name}</p>
                )}
            </div>
            <div>
              <label htmlFor="eq-contact" className={labelCls}>
                Email or phone *
              </label>
              <input
                id="eq-contact"
                className={inputCls}
                value={form.contact}
                onChange={set("contact")}
                onBlur={blur("contact")}
                aria-invalid={errors.contact ? true : undefined}
                aria-describedby={errors.contact ? "eq-contact-error" : undefined}
                placeholder="you@startup.com / +260..."
                maxLength={160}
                autoComplete="email"
                inputMode="email"
              />
              {errors.contact && (
                  <p id="eq-contact-error" className={errCls}>{errors.contact}</p>
                )}
            </div>
          </div>

          {/* Startup */}
          <p className="mb-6 font-mono text-caption uppercase tracking-[0.25em] text-[#14B8A6]">
            The startup
          </p>
          <div className="mb-6 grid grid-cols-1 gap-6 md:grid-cols-2">
            <div>
              <label htmlFor="eq-startup" className={labelCls}>
                Startup name *
              </label>
              <input
                id="eq-startup"
                className={inputCls}
                value={form.startup}
                onChange={set("startup")}
                onBlur={blur("startup")}
                aria-invalid={errors.startup ? true : undefined}
                aria-describedby={errors.startup ? "eq-startup-error" : undefined}
                placeholder="e.g. AgroLink"
                maxLength={160}
                autoComplete="organization"
              />
              {errors.startup && (
                  <p id="eq-startup-error" className={errCls}>{errors.startup}</p>
                )}
            </div>
            <div>
              <label htmlFor="eq-website" className={labelCls}>
                Website <span>(optional)</span>
              </label>
              <input
                id="eq-website"
                className={inputCls}
                value={form.website}
                onChange={set("website")}
                onBlur={blur("website")}
                maxLength={500}
                placeholder="https://…"
                type="url"
                inputMode="url"
                autoComplete="url"
              />
            </div>
          </div>
          <div className="mb-6">
            <p id="eq-stage-label" className={labelCls}>Stage *</p>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2" role="group" aria-labelledby="eq-stage-label">
              {STAGES.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  aria-pressed={form.stage === s.id}
                  onClick={() => {
                    setForm((f) => ({ ...f, stage: s.id }));
                    setErrors((er) => ({ ...er, stage: undefined }));
                  }}
                  className={`min-h-11 rounded-lg border p-4 text-left ${
                    form.stage === s.id
                      ? "border-[#14B8A6] bg-[#14B8A6]"
                      : "border-white/40 bg-background"
                  }`}
                >
                  <span className="font-semibold text-white">{s.label}</span>
                  <p className="mt-2 text-sm text-white">{s.hint}</p>
                </button>
              ))}
            </div>
            {errors.stage && <p className={errCls}>{errors.stage}</p>}
          </div>
          <div className="mb-6">
            <label htmlFor="eq-pitch" className={labelCls}>
              What are you building? *
            </label>
            <textarea
              id="eq-pitch"
              rows={4}
              className={`${inputCls} resize-y`}
              value={form.pitch}
              onChange={set("pitch")}
                onBlur={blur("pitch")}
                aria-invalid={errors.pitch ? true : undefined}
                aria-describedby={errors.pitch ? "eq-pitch-error" : undefined}
              placeholder="What it does, who it is for, and why it matters — a few sentences."
            />
            {errors.pitch && (
                  <p id="eq-pitch-error" className={errCls}>{errors.pitch}</p>
                )}
          </div>
          <div className="mb-12">
            <label htmlFor="eq-traction" className={labelCls}>
              Traction <span>(optional)</span>
            </label>
            <textarea
              id="eq-traction"
              rows={3}
              className={`${inputCls} resize-y`}
              value={form.traction}
              onChange={set("traction")}
              placeholder="Users, revenue, pilots, partnerships — whatever proves momentum."
            />
          </div>

          {/* The ask */}
          <p className="mb-6 font-mono text-caption uppercase tracking-[0.25em] text-[#14B8A6]">
            The ask
          </p>
          <div className="mb-6">
            <label htmlFor="eq-needs" className={labelCls}>
              What do you need from Zipangile? *
            </label>
            <textarea
              id="eq-needs"
              rows={4}
              className={`${inputCls} resize-y`}
              value={form.needs}
              onChange={set("needs")}
                onBlur={blur("needs")}
                aria-invalid={errors.needs ? true : undefined}
                aria-describedby={errors.needs ? "eq-needs-error" : undefined}
              placeholder="e.g. Build our MVP and act as technical co-founder for the first year."
            />
            {errors.needs && (
                  <p id="eq-needs-error" className={errCls}>{errors.needs}</p>
                )}
          </div>
          <div className="mb-6">
            <label htmlFor="eq-deck" className={labelCls}>
              Pitch deck link <span>(optional)</span>
            </label>
            <input
              id="eq-deck"
              className={inputCls}
              value={form.deck}
              onChange={set("deck")}
              onBlur={blur("deck")}
              maxLength={500}
              placeholder="Google Drive, Dropbox, DocSend…"
              type="url"
              inputMode="url"
            />
          </div>
          <div className="mb-8">
            <label htmlFor="eq-notes" className={labelCls}>
              Anything else <span>(optional)</span>
            </label>
            <textarea
              id="eq-notes"
              rows={3}
              className={`${inputCls} resize-y`}
              value={form.notes}
              onChange={set("notes")}
              placeholder="Co-founders, timelines, constraints — anything we should know."
            />
          </div>

          {submitError && (
            <p className="field-error mb-6" role="alert">{submitError}</p>
          )}

          <p className="text-sm text-white/80">We use this application only to assess it and contact you about it, as explained in our <a href="/privacy" className="underline underline-offset-4">privacy notice</a>.</p>
              <button
            type="submit"
            disabled={submitting}
            className="btn-brand w-full px-8 py-4 text-lead disabled:opacity-60"
          >
            {submitting ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Submitting…
              </>
            ) : (
              <>
                <Handshake className="w-4 h-4" />
                Submit application
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
          <p className="mt-4 text-center text-sm text-white">
            Selective by design — we take on a small number of partnerships
            each year. We reply to every serious application.
          </p>
        </form>
      </div>
    </section>
  );
}
