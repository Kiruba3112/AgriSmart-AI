import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          light: '#34D399', // Emerald 400
          DEFAULT: '#059669', // Emerald 600
          dark: '#064E3B', // Emerald 900 (Deep Green)
          leaf: '#10B981', // Leaf Green
        },
        surface: {
          DEFAULT: '#FFFFFF',
          soft: '#F8FAFC', // Very light grey/blue
          muted: '#F1F5F9',
        },
        accent: {
          light: '#DCFCE7', // Light green background
          DEFAULT: '#22C55E', // Standard vibrant green
        }
      },
      fontFamily: {
        manrope: ['Manrope', 'sans-serif'],
        plus: ['Plus Jakarta Sans', 'sans-serif'],
        inter: ['Inter', 'sans-serif'],
        dm: ['DM Sans', 'sans-serif'],
      },
      boxShadow: {
        'soft': '0 4px 20px -2px rgba(0, 0, 0, 0.05)',
        'premium': '0 20px 40px -15px rgba(5, 150, 105, 0.1)',
      },
       animation: {
        'fade-in': 'fadeIn 0.6s ease-out',
        'slide-up': 'slideUp 0.6s ease-out',
        'subtle-pulse': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}

export default config
