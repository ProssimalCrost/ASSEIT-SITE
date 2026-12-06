import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        // cores originais (mantidas por compatibilidade)
        asseitBlue: "#0284C7",
        asseitYellow: "#FACC15",
        // paleta institucional: azul da logo + azul-marinho + amarelo do "sol"
        brand: {
          50: "#f0f9ff",
          100: "#e0f2fe",
          200: "#bae6fd",
          300: "#7dd3fc",
          400: "#38bdf8",
          500: "#0ea5e9",
          600: "#0284c7",
          700: "#0369a1",
          800: "#075985",
          900: "#0c4a6e",
        },
        navy: {
          700: "#14307a",
          800: "#0d2260",
          900: "#081a4b",
          950: "#050f2e",
        },
      },
      fontFamily: {
        sans: [
          '"Plus Jakarta Sans Variable"',
          "ui-sans-serif",
          "system-ui",
          "-apple-system",
          "Segoe UI",
          "Roboto",
          "sans-serif",
        ],
      },
      boxShadow: {
        soft: "0 12px 32px -14px rgba(8, 26, 75, 0.28)",
        lift: "0 22px 44px -18px rgba(8, 26, 75, 0.35)",
      },
    },
  },
  plugins: [],
};
export default config;
