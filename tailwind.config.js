/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Montserrat', 'sans-serif'],
        pixel: ['"Press Start 2P"', 'cursive'],
      },
      colors: {
        'night-dark': '#0D1B2A',
        'night-mid': '#1A0F3C',
        'night-purple': '#2D1654',
        'city-pink': '#FF6B9D',
        'city-lavender': '#C8A8E9',
        'neon-pink': '#FF2D78',
        'neon-cyan': '#00E5FF',
        'neon-yellow': '#FFE14D',
        'road-dark': '#1A1A2E',
        'road-edge': '#6B3FA0',
      },
    },
  },
  plugins: [],
}
