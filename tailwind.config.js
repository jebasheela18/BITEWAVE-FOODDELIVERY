/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        tomato: "#ff4d3d",
        saffron: "#ffb703",
        mint: "#00b894",
        berry: "#9b2cff",
        ink: "#141414",
        cream: "#fff7ec",
        gold: "#c9a962",
        champagne: "#f5e6d3",
      },
      boxShadow: {
        soft: "0 18px 55px rgba(18, 18, 18, 0.12)",
        glow: "0 20px 60px rgba(255, 77, 61, 0.24)",
      },
      fontFamily: {
        display: ["Inter", "ui-sans-serif", "system-ui"],
      },
    },
  },
  plugins: [],
};
