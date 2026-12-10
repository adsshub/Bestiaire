/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
  fontFamily: {
    title: ["Creepster", "cursive"],
    display: ['"Bebas Neue"', "sans-serif"],
    type: ['"Special Elite"', "monospace"],
  },
  colors: {
    abysse: "#050b0a",
    lac: "#0d1f1c",
    marais: "#1f4a42",
    algue: "#6f9a5f",
    papier: "#e8dcb8",
    encre: "#2a1c10",
    sang: "#a31d1d",
    ocre: "#d9a441",
  },
},
  },
  plugins: [],
}

