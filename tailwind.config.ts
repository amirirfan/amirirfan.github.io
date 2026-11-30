import type { Config } from "tailwindcss";
export default {
  content: ["./app/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: { paper: "#EDF1F4", ink: "#0F1D2E", mute: "#52627A", line: "#CBD5DF", signal: "#0E7C86", alert: "#D9480F" },
      fontFamily: { display: ["var(--font-display)", "sans-serif"], body: ["var(--font-body)", "sans-serif"] },
    },
  },
  plugins: [],
} satisfies Config;
