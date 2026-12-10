import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: {
          950: "var(--ink-950)",
          900: "var(--ink-900)",
          800: "var(--ink-800)",
          700: "var(--ink-700)",
        },
        surface: {
          DEFAULT: "var(--surface)",
          raised: "var(--surface-raised)",
          sunken: "var(--surface-sunken)",
        },
        line: "var(--line)",
        accent: {
          DEFAULT: "var(--accent)",
          strong: "var(--accent-strong)",
          soft: "var(--accent-soft)",
        },
        text: {
          DEFAULT: "var(--text)",
          muted: "var(--text-muted)",
          faint: "var(--text-faint)",
          inverse: "var(--text-inverse)",
        },
        positive: "var(--positive)",
        warning: "var(--warning)",
        danger: "var(--danger)",
        teal: { DEFAULT: "var(--teal)", soft: "var(--teal-soft)" },
        amber: { DEFAULT: "var(--amber)", soft: "var(--amber-soft)" },
        coral: { DEFAULT: "var(--coral)", soft: "var(--coral-soft)" },
        sky: { DEFAULT: "var(--sky)", soft: "var(--sky-soft)" },
        rose: { DEFAULT: "var(--rose)", soft: "var(--rose-soft)" },
      },
      fontFamily: {
        sans: ["var(--font-sans)"],
        display: ["var(--font-display)"],
        mono: ["var(--font-mono)"],
      },
      borderRadius: {
        card: "14px",
        pill: "999px",
      },
      boxShadow: {
        raised: "0 1px 2px rgba(8, 11, 20, 0.06), 0 8px 24px -12px rgba(8, 11, 20, 0.18)",
        pop: "0 24px 60px -28px rgba(8, 11, 20, 0.45)",
      },
      maxWidth: {
        prose: "68ch",
        shell: "1200px",
      },
    },
  },
  plugins: [],
};

export default config;
