/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        flipkart: {
          blue: '#2874f0',
          'blue-dark': '#1a5dc8',
          yellow: '#ff9f00',
          green: '#388e3c',
          red: '#ff6161',
          gray: '#f1f3f6',
          'gray-dark': '#878787',
          border: '#e0e0e0',
        },
      },
      fontFamily: {
        sans: [
          '-apple-system',
          'BlinkMacSystemFont',
          '"Segoe UI"',
          'Roboto',
          'sans-serif',
        ],
      },
      boxShadow: {
        card: '0 2px 4px 0 rgba(0,0,0,.08)',
        'card-hover': '0 4px 16px 0 rgba(0,0,0,.16)',
        header: '0 1px 4px 0 rgba(0,0,0,.12)',
      },
      keyframes: {
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        'fade-in': {
          '0%': { opacity: '0', transform: 'translateY(8px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        shimmer: 'shimmer 1.5s infinite linear',
        'fade-in': 'fade-in 0.2s ease-out',
      },
    },
  },
  plugins: [],
};
