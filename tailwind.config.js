/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        concrete: '#e8e4df',   // fondo gris concreto
        steel:    '#f5a623',   // amarillo acero — acento
        iron:     '#1a1a1a',   // negro sólido
        cement:   '#6b6b6b',   // gris medio
        gravel:   '#f0ece7',   // fondo alterno más claro
      },
      fontFamily: {
        display: ['Oswald', 'Impact', 'sans-serif'],
        body:    ['"Source Sans 3"', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
