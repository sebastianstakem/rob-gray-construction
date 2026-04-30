import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        heading: ["var(--font-bebas)", "Impact", "sans-serif"],
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      colors: {
        background: "#080808",
        surface: "#111111",
        "surface-2": "#1a1a1a",
        accent: {
          DEFAULT: "#C8581A",
          light: "#E06820",
        },
        cream: "#F0EAE2",
      },
    },
  },
  plugins: [],
};

export default config;
