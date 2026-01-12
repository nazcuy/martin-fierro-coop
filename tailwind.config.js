/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        'primary': '#854abf',
        'background-light': '#f7f6f8',
        'background-dark': '#19141e',
        'card-dark': '#221c26',
        'sidebar-dark': '#141216',
      },
      boxShadow: {
        'neo': '8px 8px 0px 0px #854abf',
        'neo-sm': '4px 4px 0px 0px #854abf',
        'neo-white': '6px 6px 0px 0px #ffffff',
      },
      fontFamily: {
        'display': ['Manrope', 'sans-serif'],
      },
      borderRadius: {
        'DEFAULT': '1rem',
        'lg': '2rem',
        'xl': '3rem',
      }
    },
  },
  plugins: [],
}
