/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#2E7D32',
        secondary: '#81C784',
        accent: '#C62828',
        cream: '#F7F3EA'
      },
      boxShadow: {
        soft: '0 18px 50px rgba(46, 125, 50, 0.12)'
      }
    }
  },
  plugins: []
};
