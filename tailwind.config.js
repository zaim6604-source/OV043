/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        poppins: ['Poppins', 'sans-serif'],
        opensans: ['"Open Sans"', 'sans-serif'],
      },
      colors: {
        accent: '#22c55e',
        'accent-dark': '#16a34a',
        charcoal: '#111827',
        'charcoal-light': '#1f2937',
        'charcoal-mid': '#374151',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(40px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        bounce2: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(10px)' },
        },
        glow: {
          '0%, 100%': { boxShadow: '0 0 8px #22c55e' },
          '50%': { boxShadow: '0 0 20px #22c55e, 0 0 40px #22c55e55' },
        },
        ping2: {
          '0%': { transform: 'scale(1)', opacity: '1' },
          '75%, 100%': { transform: 'scale(1.5)', opacity: '0' },
        },
      },
      animation: {
        fadeUp: 'fadeUp 0.7s ease forwards',
        fadeIn: 'fadeIn 0.6s ease forwards',
        bounce2: 'bounce2 1.5s ease-in-out infinite',
        glow: 'glow 2s ease-in-out infinite',
        ping2: 'ping2 1.5s cubic-bezier(0, 0, 0.2, 1) infinite',
      },
    },
  },
  plugins: [],
}
