import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // BAAB Real Estate — navy blue + gold, from the logo.
        brand: {
          50: "#f2f5fb",
          100: "#e2e9f5",
          200: "#c3d2ea",
          300: "#9db4d6",
          400: "#3b5b8f",
          500: "#1e3a6e",
          600: "#0f2a5c",
          700: "#0c2249",
          800: "#0a1c3a",
          900: "#071426",
        },
        gold: {
          100: "#faf3d9",
          200: "#f3e5a8",
          300: "#e3c766",
          400: "#d4af37",
          500: "#c9a227",
          600: "#a8861f",
          700: "#8a6d18",
        },
        ink: "#0f172a",
      },
      fontFamily: {
        sans: ["var(--font-geist-sans)", "ui-sans-serif", "system-ui", "Segoe UI", "Roboto", "sans-serif"],
      },
      boxShadow: {
        card: "0 2px 12px rgba(15,23,42,0.06)",
        "card-hover": "0 20px 40px rgba(15,23,42,0.14)",
      },
    },
  },
  plugins: [],
};
export default config;
