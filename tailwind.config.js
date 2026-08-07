/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        charcoal: "#1a1815",
        cream: "#faf6ee",
        terracotta: "#c1552c",
        mexred: "#a3212b",
        deepgreen: "#1f4d3a",
        gold: "#d4a63a",
      },
      fontFamily: {
        display: ["'Playfair Display'", "serif"],
        body: ["'Inter'", "sans-serif"],
      },
    },
  },
  plugins: [],
};
