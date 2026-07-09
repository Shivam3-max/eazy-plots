import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          50: "#F2F6FA",
          100: "#E1EAF3",
          200: "#C3D5E7",
          300: "#96B4D1",
          400: "#628CB4",
          500: "#3F6D99",
          600: "#2D567F",
          700: "#224467",
          800: "#183453",
          900: "#102844",
          950: "#0A1B30",
        },
        brass: {
          50: "#FAF6EE",
          100: "#F3EAD8",
          200: "#E6D4AF",
          300: "#D5BA82",
          400: "#C4A05C",
          500: "#B08D4A",
          600: "#96733A",
          700: "#775A2F",
          800: "#5C4626",
          900: "#463620",
        },
        stone: {
          25: "#FCFBF9",
          50: "#F8F6F2",
          100: "#F0EDE6",
          200: "#E3DED2",
        },
        ink: {
          DEFAULT: "#101D2C",
          soft: "#3D4C5E",
          muted: "#68788A",
          faint: "#93A1B1",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        card: "0 1px 2px rgba(16,29,44,0.04), 0 4px 16px rgba(16,29,44,0.05)",
        "card-hover": "0 2px 4px rgba(16,29,44,0.05), 0 12px 32px rgba(16,29,44,0.10)",
        premium: "0 20px 50px -12px rgba(10,27,48,0.18)",
        glow: "0 0 0 1px rgba(176,141,74,0.25), 0 8px 30px rgba(176,141,74,0.12)",
      },
      borderRadius: {
        "4xl": "2rem",
      },
      animation: {
        marquee: "marquee 32s linear infinite",
        "fade-up": "fadeUp 0.7s cubic-bezier(0.22,1,0.36,1) both",
        "pulse-soft": "pulseSoft 3s ease-in-out infinite",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        pulseSoft: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.55" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
