/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["'Plus Jakarta Sans'", "system-ui", "sans-serif"],
      },
      colors: {
        brand: {
          50: "#eefbf7",
          100: "#d4f3ea",
          200: "#ace6d4",
          300: "#78d2b8",
          400: "#46b89a",
          500: "#249c81",
          600: "#1a7d68",
          700: "#176455",
          800: "#155046",
          900: "#13433a",
        },
        sunset: {
          50: "#fff4ea",
          100: "#ffe3c7",
          200: "#ffc58a",
          300: "#ffa14d",
          400: "#f3812a",
          500: "#dc661a",
          600: "#b84f15",
          700: "#933d14",
          800: "#783316",
          900: "#652c15",
        },
      },
      boxShadow: {
        soft: "0 1px 2px rgba(17, 32, 28, 0.04), 0 8px 24px -8px rgba(17, 32, 28, 0.10)",
      },
    },
  },
  plugins: [],
};
