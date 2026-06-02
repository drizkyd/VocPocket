/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#6366F1',
        secondary: '#8B5CF6',
        accent: '#FBBF24',
        dark: '#0F172A',
      },
      fontFamily: {
        sans: ['Poppins', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
      animation: {
        'float': 'float 3s ease-in-out infinite',
        'glow': 'logoGlow 3s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-15px)' },
        },
        logoGlow: {
          '0%, 100%': { textShadow: '0 0 20px #818cf8, 0 0 40px #6366f1' },
          '50%': { textShadow: '0 0 30px #c084fc, 0 0 60px #a855f7' },
        },
      },
    },
  },
  plugins: [],
}
