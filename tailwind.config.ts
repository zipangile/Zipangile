import type { Config } from "tailwindcss";

/**
 * Design tokens (Phase 2a): colour roles, type scale 16/20/25/31/39
 * (x1.25, caption 12 for meta only), weights 400 + 600, spacing on the
 * 4/8/16/24/32/48 scale (Tailwind's rem scale), two tinted shadows.
 * Text on dark is white — no grey tokens for text.
 */
const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#0D0716",
        surface: "#190D2B",
        text: "#FFFFFF",
        muted: "#FFFFFF",
        divider: "rgb(255 255 255 / 0.07)",
        primary: "#9721FF",
        accent: "#FF2E9A",
        // Electric purple (brand) scale — sampled from the Zipangile brand mark
        brand: {
          200: "#D9B8FF",
          300: "#C07FFF",
          400: "#A94DFF",
          500: "#9721FF",
          600: "#7E1AD9",
          700: "#6713B3",
          950: "#2A0A4D",
        },
        // Vibrant pink companion scale
        brandpink: {
          300: "#FF7CC0",
          400: "#FF529F",
          500: "#FF2E9A",
          600: "#E01F86",
          700: "#C21771",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        mono: ["var(--font-geist-mono)", "ui-monospace", "monospace"],
        display: ["var(--font-righteous)", "var(--font-inter)", "sans-serif"],
      },
      fontSize: {
        caption: ["0.75rem", { lineHeight: "1.5" }],
        body: ["1rem", { lineHeight: "1.5" }],
        lead: ["1.25rem", { lineHeight: "1.5" }],
        title: ["1.5625rem", { lineHeight: "1.2" }],
        heading: ["1.9375rem", { lineHeight: "1.15" }],
        display: ["2.4375rem", { lineHeight: "1.15" }],
      },
      boxShadow: {
        sm: "0 1px 2px rgb(13 7 22 / 0.6), 0 8px 24px -12px rgb(42 10 77 / 0.8)",
        lg: "0 2px 4px rgb(13 7 22 / 0.6), 0 24px 48px -12px rgb(42 10 77 / 0.9)",
      },
    },
  },
  plugins: [],
};

export default config;
