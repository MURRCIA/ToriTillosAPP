/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{html,ts}'],
  theme: {
    extend: {
      colors: {
        brand: {
          black: '#0A0A0A',
          red: '#DC2626',
          white: '#FFFFFF',
          gray: '#1A1A1A',
          muted: '#737373',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 8px 32px rgba(0, 0, 0, 0.45)',
        glow: '0 0 24px rgba(220, 38, 38, 0.25)',
      },
    },
  },
  plugins: [],
};
