// tailwind.config.js
/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: [
    "./index.html", // Vite's main HTML file
    "./src/**/*.{js,jsx,ts,tsx}", // All JS/JSX/TS/TSX files in src/
  ],
  theme: {
    extend: {
      // Your custom theme extensions
    },
  },
  plugins: [
    require('@tailwindcss/typography'),
  ],
};