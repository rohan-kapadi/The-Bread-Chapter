import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ivory: "#F6F1E9",
        gold: {
          DEFAULT: "#B08D45",
          dark: "#8A6A2F",
          light: "#C9A96E",
          muted: "#D4B896",
        },
        espresso: {
          DEFAULT: "#2A2118",
          light: "#3D3024",
        },
        beige: {
          DEFAULT: "#E4D9C6",
          light: "#F0EAE0",
        },
        cream: "#F5EFE6",
      },
      fontFamily: {
        serif: ["Cormorant Garamond", "Playfair Display", "Georgia", "serif"],
        sans: ["DM Sans", "Inter", "system-ui", "sans-serif"],
      },
      letterSpacing: {
        "widest-plus": "0.25em",
        "ultra-wide": "0.35em",
      },
      fontSize: {
        "hero": ["clamp(3rem, 8vw, 7.5rem)", { lineHeight: "1.05", letterSpacing: "-0.02em" }],
        "display": ["clamp(2.5rem, 5vw, 4.5rem)", { lineHeight: "1.1", letterSpacing: "-0.01em" }],
        "section": ["clamp(1.75rem, 3.5vw, 3rem)", { lineHeight: "1.15" }],
      },
      backgroundImage: {
        "gold-gradient": "linear-gradient(135deg, #C9A96E 0%, #B08D45 50%, #8A6A2F 100%)",
        "ivory-gradient": "linear-gradient(180deg, #F6F1E9 0%, #E4D9C6 100%)",
        "espresso-gradient": "linear-gradient(180deg, #2A2118 0%, #1a1410 100%)",
      },
      animation: {
        "fade-in": "fadeIn 0.8s ease forwards",
        "slide-up": "slideUp 0.9s ease forwards",
        "slow-zoom": "slowZoom 8s ease-in-out infinite alternate",
        "float": "float 6s ease-in-out infinite",
        "shimmer": "shimmer 2.5s linear infinite",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideUp: {
          "0%": { opacity: "0", transform: "translateY(30px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        slowZoom: {
          "0%": { transform: "scale(1)" },
          "100%": { transform: "scale(1.08)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-8px)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% center" },
          "100%": { backgroundPosition: "200% center" },
        },
      },
      boxShadow: {
        "gold": "0 4px 20px rgba(176, 141, 69, 0.25)",
        "gold-lg": "0 8px 40px rgba(176, 141, 69, 0.35)",
        "espresso": "0 4px 20px rgba(42, 33, 24, 0.4)",
      },
      transitionDuration: {
        "400": "400ms",
        "600": "600ms",
      },
    },
  },
  plugins: [],
};

export default config;
