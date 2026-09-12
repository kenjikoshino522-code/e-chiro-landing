import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          blue: "#1E00DC",
          yellow: "#FFE600",
        },
      },
      fontFamily: {
        sans: ["var(--font-zen-kaku)", "sans-serif"],
        heading: ["var(--font-chakra-petch)", "var(--font-zen-kaku)", "sans-serif"],
      },
      transitionTimingFunction: {
        premium: "cubic-bezier(0.16, 1, 0.3, 1)",
        "premium-slow": "cubic-bezier(0.22, 1, 0.36, 1)",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        ripple: {
          "0%": { transform: "scale(0)", opacity: "0.5" },
          "100%": { transform: "scale(1)", opacity: "0" },
        },
        drift: {
          "0%, 100%": { transform: "translate(0, 0) scale(1)" },
          "50%": { transform: "translate(4%, -6%) scale(1.15)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        glow: {
          "0%, 100%": {
            boxShadow: "0 0 0 1px rgba(30,0,220,0.3), 0 0 18px 2px rgba(30,0,220,0.25)",
          },
          "50%": {
            boxShadow: "0 0 0 1px rgba(30,0,220,0.45), 0 0 34px 8px rgba(30,0,220,0.4)",
          },
        },
      },
      animation: {
        marquee: "marquee 32s linear infinite",
        "marquee-slow": "marquee 70s linear infinite",
        ripple: "ripple 0.6s ease-out",
        drift: "drift 22s ease-in-out infinite",
        "drift-slow": "drift 30s ease-in-out infinite",
        shimmer: "shimmer 2.6s linear infinite",
        glow: "glow 2.6s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
