import typography from "@tailwindcss/typography";

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./App.tsx",
    "./index.tsx",
    "./types.ts",
    "./constants.ts",
    "./components/**/*.tsx",
    "./pages/**/*.tsx",
    "./context/**/*.tsx",
    "./hooks/**/*.ts",
    "./services/**/*.ts",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#22c55e", // Green 500
        "primary-dark": "#16a34a", // Green 600
        "primary-light": "#86efac", // Green 300
        secondary: "#f97316", // Orange 500
        "secondary-dark": "#ea580c", // Orange 600
        background: "#f8fafc", // Slate 50
        surface: "#ffffff",
        "on-surface": "#1e293b", // Slate 800
        "on-primary": "#ffffff",
        "on-secondary": "#ffffff",
        muted: "#64748b", // Slate 500
      },
      fontFamily: {
        sans: ["Inter", "sans-serif"],
      },
    },
  },
  plugins: [typography],
};
