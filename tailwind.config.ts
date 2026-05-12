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
        "soft-pink": "#F8AFC1",
        "light-pink": "#FFD6E0",
        blush: "#FADADD",
        lavender: "#C7C5F4",
        "baby-blue": "#BFDFFF",
        "cream-white": "#FFF7F9",
        "coral-pink": "#FF8FA3",
      },
      fontFamily: {
        sans: ["Poppins", "sans-serif"],
        display: ["Baloo 2", "sans-serif"],
        heading: ["Fredoka", "sans-serif"],
        rounded: ["Quicksand", "sans-serif"],
      },
      borderRadius: {
        card: "20px",
        lg: "24px",
      },
      boxShadow: {
        soft: "0 10px 25px rgba(0,0,0,0.1)",
        floating: "0 10px 25px rgba(248, 175, 193, 0.15)",
      },
    },
  },
  plugins: [],
};
export default config;
