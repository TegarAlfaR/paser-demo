/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#1B3A6B',
        accent: '#F5A623',
        'dishub-dark': '#002B5B',
        'dishub-medium': '#1E56A0',
        'dishub-orange': '#FF7E00',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
