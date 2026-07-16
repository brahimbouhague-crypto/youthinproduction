import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/app/**/*.{ts,tsx}",
    "./src/components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: "#08090D",
          50: "#F5F6F8",
          100: "#E7E9EE",
          200: "#C7CBD6",
          300: "#9BA1B3",
          400: "#6A718A",
          500: "#454B60",
          600: "#2C3145",
          700: "#1C2032",
          800: "#12141F",
          900: "#0B0C14",
          950: "#08090D",
        },
        paper: {
          DEFAULT: "#F8F6F2",
          soft: "#F1EEE7",
        },
        cobalt: {
          DEFAULT: "#2F5DFF",
          light: "#38C6F4",
          dark: "#1836B2",
        },
        coral: {
          DEFAULT: "#FF3D68",
          light: "#FF6F8F",
          dark: "#C21E45",
        },
        amber: {
          DEFAULT: "#FF9130",
          light: "#FFC04D",
          dark: "#C96A12",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "sans-serif"],
        body: ["var(--font-body)", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      backgroundImage: {
        "brand-gradient": "linear-gradient(115deg, #2F5DFF 0%, #38C6F4 28%, #FF3D68 62%, #FF9130 100%)",
        "brand-gradient-radial": "radial-gradient(circle at 30% 20%, #38C6F4 0%, #2F5DFF 35%, #FF3D68 70%, #FF9130 100%)",
        "cool-gradient": "linear-gradient(135deg, #2F5DFF 0%, #38C6F4 100%)",
        "warm-gradient": "linear-gradient(135deg, #FF3D68 0%, #FF9130 100%)",
      },
      letterSpacing: {
        tightest: "-0.06em",
        widest2: "0.35em",
      },
      transitionTimingFunction: {
        cinematic: "cubic-bezier(0.16, 1, 0.3, 1)",
      },
      animation: {
        marquee: "marquee 28s linear infinite",
        "spin-slow": "spin 14s linear infinite",
        float: "float 6s ease-in-out infinite",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-14px)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
