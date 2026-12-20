import type { Metadata, Viewport } from "next";
import { Righteous, Inter, Anton } from "next/font/google";
import "./globals.css";
import SiteShell from "../components/SiteShell";

const righteous = Righteous({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-righteous",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

// Heavy condensed display for campaign headlines ("THE POWER TO ..." energy).
// Righteous stays the wordmark/UI voice; Anton carries the big statements.
const anton = Anton({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-anton",
  display: "swap",
});

const TITLE = "Zipangile | Venture Studio & Engineering — Lusaka";
const DESCRIPTION =
  "Zipangile is a venture studio and engineering firm in Lusaka, Zambia. Scope your idea into an instant quote, book a consultation, and let us build your MVP, platform, or offline-first system.";

export const viewport: Viewport = {
  themeColor: "#0D0716",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://zipangile.tech"),
  title: { default: TITLE, template: "%s | Zipangile" },
  description: DESCRIPTION,
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
  icons: {
    icon: "/icon.svg",
    apple: "/apple-touch-icon.png",
  },
  openGraph: {
    type: "website",
    siteName: "Zipangile",
    locale: "en_ZM",
    url: "https://zipangile.tech",
    title: TITLE,
    description: DESCRIPTION,
    images: [
      {
        url: "/og.jpg",
        width: 1200,
        height: 630,
        alt: "Zipangile — We build digital products that matter.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["/og.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${righteous.variable} ${inter.variable} ${anton.variable} bg-background text-text antialiased`}
      >
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
