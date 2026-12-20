import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // hex (not var()) so opacity modifiers like bg-ink/60 work; keep in sync with :root
        bg: "#050505",
        ink: "#ece6da",
        "ink-2": "#9a958c",
        "ink-3": "#5c5852",
        warm: "#f3dcb0",
        hair: "var(--hair)",
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
    },
  },
  plugins: [],
};
export default config;
