import type { Config } from "tailwindcss";

const config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./sections/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    screens: {
      sm: "640px",
      md: "768px",
      lg: "1024px",
      xl: "1280px",
      "2xl": "1536px",
    },
    extend: {
      colors: {
        /* Legacy aliases (navbar, footer, older components) */
        primary: { DEFAULT: "var(--color-primary)", light: "var(--color-primary-light)", dark: "var(--color-primary-dark)", 50: "var(--color-primary-50)" },
        ink: { DEFAULT: "var(--color-text-primary)", muted: "var(--color-text-secondary)" },
        line: "var(--color-border)",

        /* New Ethereal Frost tokens */
        accent: { DEFAULT: "var(--color-accent)", light: "var(--color-accent-light)" },
        canvas: "var(--color-canvas)",
        surface: "var(--color-surface)",

        /* Semantic text colors — used as text-text-primary, text-text-secondary, text-text-muted */
        text: {
          primary: "var(--color-text-primary)",
          secondary: "var(--color-text-secondary)",
          muted: "var(--color-text-muted)",
        },

        /* Semantic border colors — used as border-border, border-border-subtle */
        border: {
          DEFAULT: "var(--color-border)",
          subtle: "var(--color-border-subtle)",
        },

        divider: "var(--color-divider)",
      },
      fontFamily: {
        sans: ["var(--font-jakarta)", "ui-sans-serif", "system-ui", "sans-serif"],
        secondary: ["var(--font-inter)", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      fontSize: {
        display: ["clamp(3rem, 8vw, 6.5rem)", { lineHeight: "0.98", letterSpacing: "-0.055em", fontWeight: "650" }],
        h1: ["clamp(2.5rem, 6vw, 4.75rem)", { lineHeight: "1.04", letterSpacing: "-0.045em", fontWeight: "650" }],
        h2: ["clamp(2rem, 4vw, 3.5rem)", { lineHeight: "1.1", letterSpacing: "-0.035em", fontWeight: "650" }],
        h3: ["clamp(1.375rem, 2vw, 1.75rem)", { lineHeight: "1.25", letterSpacing: "-0.02em", fontWeight: "600" }],
        "body-lg": ["1.125rem", { lineHeight: "1.75" }],
        body: ["1rem", { lineHeight: "1.7" }],
        caption: ["0.8125rem", { lineHeight: "1.5", letterSpacing: "0.02em" }],
      },
      spacing: {
        "18": "4.5rem",
        "22": "5.5rem",
        "30": "7.5rem",
      },
      borderRadius: {
        card: "var(--radius-card)",
        button: "var(--radius-button)",
      },
      boxShadow: {
        soft: "var(--shadow-soft)",
        card: "var(--shadow-card)",
        glass: "var(--shadow-glass)",
        elevated: "var(--shadow-elevated)",
        hover: "var(--shadow-hover)",
        button: "var(--shadow-button)",
        "button-hover": "var(--shadow-button-hover)",
      },
      transitionDuration: {
        fast: "var(--duration-fast)",
        normal: "var(--duration-normal)",
        slow: "var(--duration-slow)",
      },
      transitionTimingFunction: {
        unicorn: "cubic-bezier(0.16, 1, 0.3, 1)",
      },
    },
  },
  plugins: [],
} satisfies Config;

export default config;
