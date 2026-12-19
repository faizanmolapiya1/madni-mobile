/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          50: '#eef3f9',
          100: '#d5e1f0',
          200: '#acc3e1',
          300: '#7aa0ce',
          400: '#4c79b5',
          500: '#2d5894',
          600: '#1f4175',
          700: '#17325c',
          800: '#102444',
          900: '#0b192c',
          950: '#060f1c',
        },
        brand: {
          orange: '#ff6b00',
          orangeHover: '#e55d00',
          orangeLight: '#fff3eb',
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
