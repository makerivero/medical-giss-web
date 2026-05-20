import type { Config } from "tailwindcss";
import forms from "@tailwindcss/forms";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        medical: {
          50: "#eefbff",
          100: "#d8f5ff",
          200: "#b9ecff",
          300: "#83dcff",
          400: "#45c3f0",
          500: "#1aa4d2",
          600: "#0f83b3",
          700: "#116a91",
          800: "#155978",
          900: "#164a65",
        },
        aqua: {
          50: "#edfff9",
          100: "#d5fff2",
          200: "#afffe7",
          300: "#72f7d4",
          400: "#33e6bd",
          500: "#0fc9a2",
          600: "#079f82",
          700: "#0a7f6b",
          800: "#0d6457",
          900: "#0f5249",
        },
      },
      boxShadow: {
        soft: "0 18px 45px rgba(17, 106, 145, 0.12)",
        card: "0 12px 30px rgba(22, 74, 101, 0.09)",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [forms],
};

export default config;
