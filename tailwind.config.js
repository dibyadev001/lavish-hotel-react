/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        primary: "#d4af37", // Gold
        secondary: "#0b1c2d", // Royal Navy
        "secondary-light": "#152a40",
        "secondary-dark": "#06101a",
        "accent-gold": "#bfa030",
        "background-light": "#fcfcfc", // Marble white-ish
        "background-dark": "#0b1c2d",
      },
      fontFamily: {
        display: ["Playfair Display", "serif"],
        sans: ["Plus Jakarta Sans", "sans-serif"],
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
      }
    },
  },
  plugins: [],
}
