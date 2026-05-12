/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class",
  content: [
    "./app/**/*.{ts,tsx}",
    "./src/**/*.{ts,tsx}",
  ],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        background: "#050816",
        surface: "#0B1120",
        muted: "#94A3B8",
        border: "#1E293B",
        card: "#111827",
        primary: "#7C3AED",
        accent: "#22C55E",
        danger: "#F43F5E",
        warning: "#F59E0B",
      },
      boxShadow: {
        glow: "0px 0px 24px rgba(124, 58, 237, 0.25)",
      },
    },
  },
  plugins: [],
};
