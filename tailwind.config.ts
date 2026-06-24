import type { Config } from "tailwindcss";

/**
 * PursueU design tokens, wired to CSS variables so a single `data-theme="dark"`
 * on <html> flips the whole palette (see src/app/globals.css).
 */
const config: Config = {
  darkMode: ["selector", '[data-theme="dark"]'],
  content: [
    "./src/app/**/*.{ts,tsx}",
    "./src/components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // brand (constant across themes)
        indigo: {
          50: "#EEF2FF", 100: "#E0E7FF", 200: "#C7D2FE", 300: "#A5B4FC",
          400: "#818CF8", 500: "#6366F1", 600: "#4F46E5", 700: "#4338CA",
          800: "#3730A3", 900: "#312E81", 950: "#1E1B4B",
        },
        amber: { 50: "#FFFBEB", 100: "#FEF3C7", 400: "#FBBF24", 500: "#F59E0B", 600: "#D97706" },
        // themed surfaces / text (CSS vars)
        page: "var(--pg)",
        "page-tint": "var(--pg2)",
        surface: "var(--sf)",
        "surface-sunken": "var(--sf2)",
        "txt-strong": "var(--tx)",
        "txt-body": "var(--tb)",
        "txt-muted": "var(--tm)",
        "txt-muted2": "var(--tm2)",
        "txt-subtle": "var(--ts)",
        "brd": "var(--bd)",
        "brd-hair": "var(--bd2)",
        "brd-input": "var(--bdInput)",
        "brand-soft": "var(--brandSoft)",
      },
      fontFamily: {
        display: ["var(--font-space-grotesk)", "system-ui", "sans-serif"],
        sans: ["var(--font-jakarta)", "system-ui", "sans-serif"],
        mono: ["var(--font-space-mono)", "ui-monospace", "monospace"],
      },
      borderRadius: { xl: "16px", "2xl": "20px", "3xl": "28px" },
      boxShadow: {
        card: "0 1px 3px rgba(15,23,42,.08), 0 1px 2px rgba(15,23,42,.04)",
        md2: "0 4px 14px rgba(15,23,42,.08), 0 2px 4px rgba(15,23,42,.04)",
        lg2: "0 12px 28px rgba(15,23,42,.10), 0 4px 8px rgba(15,23,42,.05)",
        brand: "0 10px 28px rgba(79,70,229,.28)",
        "brand-sm": "0 4px 12px rgba(79,70,229,.22)",
      },
      keyframes: {
        shimmer: { "0%": { backgroundPosition: "-400px 0" }, "100%": { backgroundPosition: "400px 0" } },
        up: { from: { opacity: "0", transform: "translateY(10px)" }, to: { opacity: "1", transform: "none" } },
        fade: { from: { opacity: "0" }, to: { opacity: "1" } },
      },
      animation: { shimmer: "shimmer 1.2s linear infinite", up: "up .2s ease", fade: "fade .15s ease" },
    },
  },
  plugins: [],
};

export default config;
