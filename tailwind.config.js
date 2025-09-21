/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        'laussanne-300': ['Laussanne-300', 'sans-serif'],
        'laussanne-500': ['Laussanne-500', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
