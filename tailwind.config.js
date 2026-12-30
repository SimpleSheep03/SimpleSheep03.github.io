/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      fontFamily: {
        serif: ["Playfair Display", "Iowan Old Style", "Georgia", "serif"],
        sans: ["Source Sans 3", "ui-sans-serif", "system-ui", "-apple-system", "Segoe UI", "Roboto", "sans-serif"],
      },
      colors: {
        paper: "var(--bg)",
        ink: "var(--fg)",
        mute: "var(--muted)",
        rule: "var(--rule)",
      },
    },
  },
  plugins: [],
};
