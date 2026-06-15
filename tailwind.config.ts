import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./data/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // الثيم المركزي — عدّل الألوان من هنا فقط
        background: "#0a0a0a", // خلفية داكنة جداً
        surface: "#141414", // خلفية البطاقات
        "surface-2": "#1c1c1c", // خلفية ثانوية أفتح قليلاً
        border: "#2a2a2a", // لون الحدود
        primary: {
          DEFAULT: "#ff5733", // اللون الأساسي (برتقالي/أحمر)
          hover: "#ff6f4d",
          dark: "#e6431f",
        },
        text: {
          DEFAULT: "#f5f5f5", // النص الأساسي الفاتح
          muted: "#a1a1a1", // النص الثانوي الرمادي
        },
        whatsapp: "#25D366",
      },
      fontFamily: {
        sans: ["var(--font-arabic)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        glow: "0 0 40px -10px rgba(255, 87, 51, 0.45)",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.6s ease-out forwards",
      },
    },
  },
  plugins: [],
};

export default config;
