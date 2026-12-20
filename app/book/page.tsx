import React from "react";
import type { Metadata } from "next";
import BookingForm from "../../components/BookingForm";
import Footer from "../../components/Footer";

export const metadata: Metadata = {
  title: "Book a Consultation",
  description:
    "Book a consultation with Zipangile in Lusaka. Pick a service and a date — we confirm within two working days, and no payment is taken until your slot is confirmed.",
  alternates: { canonical: "/book" },
};

/**
 * /book — consultation booking as a dedicated page.
 * The saved quote (if any) attaches automatically via localStorage.
 */
export default function BookPage() {
  return (
    <main className="min-h-svh bg-background pt-24 text-text antialiased">
      <BookingForm />
      <Footer />
    </main>
  );
}
