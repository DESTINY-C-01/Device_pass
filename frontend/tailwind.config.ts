import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: { DEFAULT: "#6738D3", soft: "#EFE9FB", light: "#9B7AF0" },
        navy: "#15152B",
        surface: "#F8F9FC",
        success: "#16A36A",
        warning: "#F59E0B",
      },
      boxShadow: {
        card: "0 1px 2px rgba(21,21,43,.04), 0 8px 24px -12px rgba(21,21,43,.12)",
        lift: "0 2px 4px rgba(21,21,43,.05), 0 18px 40px -16px rgba(103,56,211,.35)",
      },
      fontFamily: { sans: ["var(--font-inter)", "system-ui", "sans-serif"] },
    },
  },
  plugins: [],
};
export default config;
