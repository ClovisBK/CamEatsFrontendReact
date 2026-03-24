/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        spice: '#C75B2A',
        palmoil: '#E8903A',
        forest: '#2D6A4F',
        cream: '#FDF6EC',
        groundnut: '#F2E8D5',
        charcoal: '#1C1C1C',
      }
    },
  },
  plugins: [],
}

