/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'bg-primary': '#0F0F23',
        'bg-secondary': '#1A1A2E',
        'accent-gold': '#D4AF37',
        'accent-gold-light': '#F59E0B',
        'accent-green': '#2D5A4A',
        'accent-green-light': '#22C55E',
        'text-primary': '#F8FAFC',
        'text-secondary': '#94A3B8',
        'text-muted': '#64748B',
        gold: {
          DEFAULT: '#D4AF37',
          50: '#F9F8F0',
          100: '#F2F0E5',
          200: '#E5E2D6',
          300: '#D6D2BE',
          400: '#C5BFA8',
          500: '#B4A69A',
          600: '#A38F8D',
          700: '#927980',
          800: '#816273',
          900: '#714B67',
        },
        green: {
          DEFAULT: '#2D5A4A',
          50: '#F0F5F3',
          100: '#DCE9E4',
          200: '#B9D5CC',
          300: '#97C1B3',
          400: '#74AD9B',
          500: '#529883',
          600: '#327D6C',
          700: '#2D5A4A',
          800: '#274238',
          900: '#213028',
        }
      },
      fontFamily: {
        'display': ['Russo One', 'sans-serif'],
        'body': ['Chakra Petch', 'sans-serif'],
        'creepster': ['Creepster', 'cursive'],
      }
    }
  },
  plugins: [],
}
