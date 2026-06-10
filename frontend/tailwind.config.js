/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cyberyellow: "#FFE600",
        neonmint: "#39FF14",
        hotorange: "#FF5F1F",
      },
      fontFamily: {
        grotesk: ["'Space Grotesk'", "sans-serif"],
      },
      boxShadow: {
        brutal: "5px 5px 0px 0px #000000",
        'brutal-active': "2px 2px 0px 0px #000000",
        'brutal-lg': "8px 8px 0px 0px #000000",
      },
    },
  },
  plugins: [],
}
