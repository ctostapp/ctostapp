/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        cream: '#FFF5E0',
        'green-light': '#8DECB4',
        'green-dark': '#41B06E',
        navy: '#141E46',
      },
      fontFamily: {
        sans: ['Outfit', 'sans-serif'],
        display: ['Space Grotesk', 'sans-serif'],
      },
      backgroundImage: {
        'gradient-hero': 'linear-gradient(135deg, #FFF5E0 0%, #8DECB4 50%, #41B06E 100%)',
        'gradient-radial': 'radial-gradient(circle at center, #FFF5E0 0%, #8DECB4 100%)',
      },
      boxShadow: {
        'glow-sm': '0 0 10px rgba(65, 176, 110, 0.3)',
        'glow-md': '0 0 20px rgba(65, 176, 110, 0.4)',
        'glow-lg': '0 0 30px rgba(65, 176, 110, 0.5)',
        'card': '0 20px 40px rgba(65, 176, 110, 0.1)',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'pulse-glow': 'pulse-glow 2s ease-in-out infinite',
        'shimmer': 'shimmer 2s linear infinite',
        'orbit': 'orbit 20s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        'pulse-glow': {
          '0%, 100%': { boxShadow: '0 0 20px rgba(65, 176, 110, 0.4)' },
          '50%': { boxShadow: '0 0 40px rgba(65, 176, 110, 0.8)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-1000px 0' },
          '100%': { backgroundPosition: '1000px 0' },
        },
        orbit: {
          '0%': { transform: 'rotate(0deg) translateX(100px) rotate(0deg)' },
          '100%': { transform: 'rotate(360deg) translateX(100px) rotate(-360deg)' },
        },
      },
    },
  },
  plugins: [],
};
