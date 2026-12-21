import React from "react";
import type { Metadata } from "next";
import Footer from "../../components/Footer";

export const metadata: Metadata = {
  title: "Privacy Notice",
  description:
    "How Zipangile Digital Media Services handles booking, quote and equity-application personal data — lawful basis, cookies, processors, retention and your rights.",
  alternates: { canonical: "/privacy" },
};

const SECTIONS: { title: string; body: string[] }[] = [
  {
    title: "Who is responsible",
    body: ["Last updated 21 December 2026. This website is operated by Zipangile Digital Media Services, Lusaka, Zambia (\u201cwe\u201d). This notice explains how we handle personal data under Zambia's Data Protection Act No. 3 of 2021 and, where it applies to people in the EU/EEA, the GDPR. Privacy contact: privacy@zipangile.tech or 0976 557 502 \u2014 put \u201cPrivacy request\u201d in the subject line."],
  },
  {
    title: "What we collect and why",
    body: ["Consultation bookings: your name, email or phone, the service you chose, preferred date and any notes (including a saved quote you attach). We use these to respond, confirm a slot and prepare for the session. Lawful basis: steps at your request before a contract, and our legitimate interests in running the studio.", "Equity partnership applications: your name, contact details, startup name and website, stage, pitch, traction, what you need, deck link and notes. We use these only to assess the application and contact you about it. Lawful basis: steps at your request and our legitimate interests in assessing partnerships.", "Email enquiries: whatever you send us, used to reply. Please do not send sensitive personal data or other people's confidential material through these forms."],
  },
  {
    title: "Cookies and browser storage",
    body: ["This site sets no advertising or analytics cookies and uses no trackers. The quote wizard and booking form save your in-progress quote/booking in your browser's local storage (keys \u201czipangile-quote\u201d and \u201czipangile-booking\u201d) so you do not lose it between pages; it stays on your device until you submit or clear it, and you can delete it at any time in your browser settings. Because this storage is set by your own action and is needed for the feature you asked for, no cookie consent banner is shown."],
  },
  {
    title: "Who processes data for us",
    body: ["Fly.io hosts this site (Amsterdam region, outside Zambia). Booking and equity-application submissions are sent to and stored in our UbuntuPlay Hub system (ubuntuplay.zipangile.tech, also hosted on Fly.io) so we can manage them. If you email us, your message is handled by our email provider. We do not sell personal data and have no advertising or analytics processors. Transfers outside Zambia happen only to run this site and manage enquiries; ask us for details of the safeguards that apply."],
  },
  {
    title: "How long we keep it",
    body: ["Booking and enquiry records: up to 24 months after last contact. Equity applications: up to 24 months after our decision, unless a partnership follows, in which case contract records are kept up to 6 years for accounting. We review and delete on this schedule; it is not yet fully automated, and backups may retain deleted data until they rotate."],
  },
  {
    title: "Your rights",
    body: ["You may ask for access to, correction, export (portability), restriction or deletion of your personal data, object to processing, and withdraw consent where we relied on it. Email privacy@zipangile.tech; we may need to verify your identity, and some records may have to be kept where the law requires. We aim to respond within 30 days. You may also complain to Zambia's Office of the Data Protection Commissioner, and \u2014 if GDPR applies to you \u2014 to your local EU/EEA supervisory authority."],
  },
  {
    title: "Security and changes",
    body: ["Access to submissions is limited to authorised people, and form submissions travel over HTTPS. If we change this notice we will update this page and the date above."],
  }
];

export default function PrivacyPage() {
  return (
    <main className="min-h-svh bg-background pt-24 text-text antialiased">
      <section className="px-6 py-24 md:py-32">
        <div className="mx-auto max-w-3xl">
          <p className="mb-4 font-mono text-caption uppercase tracking-[0.3em] text-[#14B8A6]">
            PRIVACY NOTICE
          </p>
          <h1 className="font-display mb-8 text-heading text-white md:text-display">
            Privacy notice
          </h1>
          <div className="flex flex-col gap-12">
            {SECTIONS.map((s) => (
              <div key={s.title}>
                <h2 className="mb-4 text-lead font-semibold text-white">{s.title}</h2>
                {s.body.map((p) => (
                  <p key={p.slice(0, 32)} className="mb-4 max-w-[66ch] text-white">
                    {p}
                  </p>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}
