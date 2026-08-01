/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#111827",
        ocean: "#0e7490",
        lagoon: "#14b8a6",
        coral: "#f97363",
        saffron: "#f59e0b",
        meadow: "#22c55e",
        midnight: "#111827",
      },
      fontFamily: {
        display: ["Inter", "ui-sans-serif", "system-ui"],
        body: ["Inter", "ui-sans-serif", "system-ui"],
      },
      boxShadow: {
        glow: "0 0 35px rgba(20, 184, 166, 0.32)",
        soft: "0 24px 80px rgba(15, 23, 42, 0.16)",
      },
      animation: {
        float: "float 7s ease-in-out infinite",
        orbit: "orbit 28s linear infinite",
        shimmer: "shimmer 2s linear infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-14px)" },
        },
        orbit: {
          from: { transform: "rotateY(0deg) rotateX(-12deg)" },
          to: { transform: "rotateY(360deg) rotateX(-12deg)" },
        },
        shimmer: {
          from: { backgroundPosition: "200% 0" },
          to: { backgroundPosition: "-200% 0" },
        },
      },
    },
  },
  plugins: [],
};
