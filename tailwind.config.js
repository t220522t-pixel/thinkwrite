/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        serif: ['"Noto Serif JP"', 'Georgia', 'serif'],
        sans: ['"Noto Sans JP"', 'system-ui', 'sans-serif'],
      },
      colors: {
        ink: {
          50: '#f7f6f3',
          100: '#ede9e1',
          200: '#d8d0c2',
          300: '#bcb09a',
          400: '#9f8f75',
          500: '#8a7860',
          600: '#736353',
          700: '#5e5145',
          800: '#4e433b',
          900: '#433a33',
        },
      },
    },
  },
  plugins: [],
}
