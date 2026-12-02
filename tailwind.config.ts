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
        ivory: {
          DEFAULT: "#F5F0E6",
          warm: "#F8F5EE",
          deep: "#EBE3D3",
        },
        navy: {
          DEFAULT: "#111344",
          deep: "#0F123B",
          soft: "#1E215E",
        },
        gold: {
          DEFAULT: "#C9A24B",
          bright: "#D4AF37",
          soft: "#DFC383",
          muted: "#A68232",
        },
        stone: {
          line: "#DDD5C4",
          muted: "#6B6860",
        },
      },
      fontFamily: {
        serif: ["var(--font-serif)", "Cormorant Garamond", "Playfair Display", "Georgia", "serif"],
        sans: ["var(--font-sans)", "Plus Jakarta Sans", "Inter", "system-ui", "sans-serif"],
      },
      boxShadow: {
        editorial: "0 20px 50px -20px rgba(17, 19, 68, 0.08)",
        card: "0 12px 32px -12px rgba(17, 19, 68, 0.06)",
      },
    },
  },
  plugins: [],
};

export default config;
