Vaid Pr Site
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/Portfolio.jsx",
    "./src/portfolio-components/**/*.{js,jsx,ts,tsx}"
  ],
  theme: {
    extend: {
      animation: {
        'fade-in-down': 'fadeInDown 1s ease-out',
        'fade-in': 'fadeIn 1.2s ease-out',
        'fade-in-up': 'fadeInUp 1s ease-out',
      },
      keyframes: {
        fadeInDown: {
          '0%': { opacity: '0', transform: 'translateY(-30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      scale: {
        '102': '1.02',
        '103': '1.03',
      },
    },
  },
  corePlugins: {
    preflight: false, // <-- this stops global CSS reset from breaking your other pages
  },
  plugins: [],
}
