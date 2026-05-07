/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        luxury: {
          dark: '#0a0a0a',
          emerald: '#10b981',
          gold: '#d4af37',
        }
      },
      fontFamily: {
        luxury: ['Playfair Display', 'serif'],
        modern: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
