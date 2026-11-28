/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        gold: {
          50: '#FDFBF7',
          100: '#F9F4E8',
          200: '#F0E4C7',
          300: '#E4D09F',
          400: '#D6BC74',
          500: '#C9A44C', // Primary Rich Gold
          600: '#B08B35',
          700: '#8E6F25',
          800: '#6C531B',
          900: '#4D3A11',
        },
        noir: {
          50: '#2A2A2A',
          100: '#242424',
          200: '#1F1F1F',
          300: '#1A1A1A',
          400: '#171717', // Deep Black
          500: '#141414',
          600: '#101010',
          700: '#0D0D0D',
          800: '#0A0A0A',
          900: '#050505',
        },
        parchment: {
          50: '#FCFAF7',
          100: '#FAF8F5',
          200: '#F5F1E8', // Warm Off-White
          300: '#EDE6D8',
          400: '#E2D9C5',
          500: '#D5C9B0',
        },
        charcoal: {
          DEFAULT: '#252525',
          muted: '#635F59',
          light: '#8C857B',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        serif: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      boxShadow: {
        'luxury': '0 4px 20px -2px rgba(23, 23, 23, 0.05), 0 2px 6px -1px rgba(201, 164, 76, 0.08)',
        'luxury-hover': '0 10px 25px -3px rgba(23, 23, 23, 0.08), 0 4px 12px -2px rgba(201, 164, 76, 0.15)',
        'gold-glow': '0 0 15px rgba(201, 164, 76, 0.25)',
      }
    },
  },
  plugins: [],
}
