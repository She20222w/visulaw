/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        grafite: '#23272f',
        chumbo: '#3a3f47',
        azulado: '#4f5d75',
        vidro: 'rgba(44, 62, 80, 0.5)',
        prata: '#cfd8dc',
        branco: '#ffffff',
      },
      fontFamily: {
        'serif': ['Playfair Display', 'Crimson Text', 'serif'],
        'body': ['Crimson Text', 'serif'],
      },
      animation: {
        'pulse-slow': 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      backdropBlur: {
        md: '8px',
        lg: '16px',
      },
    },
  },
  plugins: [],
};