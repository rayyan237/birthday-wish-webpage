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
        blush: {
          50: "#fff9fb",
          100: "#fdf0f4",
          200: "#f9dce6",
          300: "#f4c2d3",
        },
        berry: {
          400: "#e64e78",
          500: "#d82e5c",
          600: "#c01f4c",
          700: "#992145",
          800: "#7a243d",
        },
      },
      fontFamily: {
        script: ["var(--font-dancing)", "cursive"],
        handwriting: ["var(--font-caveat)", "cursive"],
        serif: ["var(--font-playfair)", "serif"],
        sans: ["var(--font-quicksand)", "sans-serif"],
      },
      boxShadow: {
        romantic: "0 18px 45px -15px rgba(216, 46, 92, 0.22)",
        soft: "0 10px 30px -10px rgba(153, 33, 69, 0.14)",
        card: "0 20px 60px -20px rgba(122, 36, 61, 0.18)",
      },
      keyframes: {
        floatSlow: {
          "0%, 100%": { transform: "translateY(0px) rotate(0deg)" },
          "50%": { transform: "translateY(-10px) rotate(1.5deg)" },
        },
        flicker: {
          "0%, 100%": { transform: "scaleY(1) scaleX(1) rotate(-1deg)", opacity: "1" },
          "25%": { transform: "scaleY(1.08) scaleX(0.94) rotate(2deg)", opacity: "0.95" },
          "50%": { transform: "scaleY(0.96) scaleX(1.04) rotate(-2deg)", opacity: "1" },
          "75%": { transform: "scaleY(1.05) scaleX(0.96) rotate(1deg)", opacity: "0.92" },
        },
        wiggleGift: {
          "0%, 100%": { transform: "rotate(0deg) scale(1)" },
          "15%": { transform: "rotate(-4deg) scale(1.03)" },
          "30%": { transform: "rotate(4deg) scale(1.03)" },
          "45%": { transform: "rotate(-2.5deg) scale(1.01)" },
          "60%": { transform: "rotate(2.5deg) scale(1.01)" },
          "75%": { transform: "rotate(0deg) scale(1)" },
        },
        smokeRise: {
          "0%": { transform: "translateY(0) scale(0.6)", opacity: "0.7" },
          "100%": { transform: "translateY(-64px) scale(2.2)", opacity: "0" },
        },
        pulseBadge: {
          "0%, 100%": { transform: "scale(1)", opacity: "1" },
          "50%": { transform: "scale(1.12)", opacity: "0.9" },
        },
      },
      animation: {
        "float-slow": "floatSlow 4.5s ease-in-out infinite",
        flicker: "flicker 0.8s ease-in-out infinite",
        "wiggle-gift": "wiggleGift 2.4s ease-in-out infinite",
        "smoke-rise": "smokeRise 2.2s ease-out forwards",
        "pulse-badge": "pulseBadge 1.8s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
