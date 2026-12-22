/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          50: '#eef0ff',
          100: '#dde1ff',
          200: '#bfc7ff',
          300: '#94a0ff',
          400: '#6b75ff',
          500: '#4f46e5',
          600: '#4338ca',
          700: '#2d268c',
          800: '#191752',
          900: '#0d1033',
          950: '#070b1e',
        },
        brand: {
          orange: '#e1005e',
          orangeHover: '#c20050',
          orangeLight: '#fff0f6',
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
        display: ['"Outfit"', '"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 4px 20px -2px rgba(11, 25, 44, 0.06)',
        cardHover: '0 14px 32px -6px rgba(11, 25, 44, 0.14)',
        header: '0 4px 24px rgba(11, 25, 44, 0.08)',
      },
      keyframes: {
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(14px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
      animation: {
        fadeInUp: 'fadeInUp 0.5s ease-out forwards',
        shimmer: 'shimmer 1.8s infinite linear',
      },
    },
  },
  plugins: [],
};
