/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "-apple-system", "Segoe UI", "Roboto", "sans-serif"],
        mono: ["JetBrains Mono", "ui-monospace", "SFMono-Regular", "Menlo", "monospace"],
      },
      colors: {
        ink: { 50: "#f6f7fb", 100: "#e9ecf5", 200: "#d2d8e8", 300: "#aab5cf", 400: "#7e8bab", 500: "#5b6886", 600: "#44506a", 700: "#2f3952", 800: "#1b2236", 900: "#0f1422", 950: "#090c16" },
        accent: { 300: "#9ae6d8", 400: "#5fd3c0", 500: "#2fbfa8", 600: "#1f9f8b" },
      },
      boxShadow: { glow: "0 0 0 1px rgba(47,191,168,0.25), 0 10px 40px -10px rgba(47,191,168,0.35)" },
      keyframes: {
        float: { "0%,100%": { transform: "translateY(0px)" }, "50%": { transform: "translateY(-10px)" } },
        blink: { "0%,100%": { opacity: "1" }, "50%": { opacity: "0" } },
      },
      animation: { float: "float 7s ease-in-out infinite", blink: "blink 1s step-end infinite" },
    },
  },
  plugins: [],
};
