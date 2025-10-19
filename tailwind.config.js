/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'brand-blue': '#3D5A80',
        'brand-teal': '#98C1D9',
        'brand-light': '#E0FBFC',
        'brand-orange': '#EE6C4D',
        'brand-dark': '#293241',
        'cream': '#FDF8F1',
      },
      fontFamily: {
        sans: ['"Poppins"', 'sans-serif'],
      },
      backgroundImage: {
        'hero-pattern': "url('https://i.ibb.co/d2C0H7h/hero-bg.png')",
        'map-pattern': "url('https://i.ibb.co/S7yL0M7/map-indonesia-stylized.png')",
      }
    },
  },
  plugins: [],
}
