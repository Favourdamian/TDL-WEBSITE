/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}', './shared/**/*.js'],
  theme: {
    extend: {
      // One step larger than Tailwind's defaults: customers found the small text hard to read
      fontSize: { xs: ['14px', '20px'], sm: ['15px', '22px'] },
      colors: {
        rose: {
          50: '#fff1f2', 100: '#ffe4e6', 200: '#fecdd3', 300: '#fda4af', 400: '#fb7185',
          500: '#f43f5e', 600: '#e11d48', 700: '#be123c', 800: '#9f1239', 900: '#881337'
        }
      }
    }
  }
};
