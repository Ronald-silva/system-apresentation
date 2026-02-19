/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./*.html", "./**/*.html"],  // Escaneia todos HTMLs
  theme: {
    extend: {
      colors: {
        'medeiros-primary': '#1E40AF',  // Azul escuro da sua marca, ajuste
        'medeiros-accent': '#EF4444',   // Vermelho para urgência/call-to-action
      },
    },
  },
  plugins: [],
}