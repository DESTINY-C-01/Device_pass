import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: { DEFAULT: "#2563EB", soft: "#EAF1FF", light: "#60A5FA" },
        navy: "#0F172A",
        surface: "#F8FAFC",
        night: { DEFAULT: "#0B1120", card: "#111A2E" },
        success: "#16A36A",
        warning: "#F59E0B",
      },
      boxShadow: {
        card: "0 1px 2px rgba(15,23,42,.04), 0 8px 24px -12px rgba(15,23,42,.12)",
        lift: "0 2px 4px rgba(15,23,42,.05), 0 18px 40px -16px rgba(37,99,235,.35)",
      },
  },
  plugins: [],
}
};

export default config;
