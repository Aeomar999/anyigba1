/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#208C82', // Teal
        secondary: '#1F2121', // Dark Charcoal
        accent: '#E6815F', // Warm Orange
        success: '#22C55E',
        warning: '#F59E0B',
        error: '#EF4444',
        neutral: '#F5F5F5',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
