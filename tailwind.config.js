/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        field: {
          950: '#06130B',
          900: '#0D2818',
          800: '#163B24',
          700: '#1F5234',
          600: '#2A7249',
          500: '#389560',
          400: '#4EC182',
          300: '#7CE0A6',
          100: '#E4F8EC',
          50: '#F4FAF6',
        },
        ivory: {
          50: '#FAF9F5',
          100: '#F3F1E8',
          200: '#E6E2D1',
          300: '#D7D0B7',
        },
        amber: {
          light: '#FFFBEB',
          gold: '#D97706',
          dark: '#B45309',
        },
        charcoal: {
          900: '#121614',
          800: '#1E2421',
          700: '#2B332F',
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        mono: ['JetBrains Mono', 'Menlo', 'monospace'],
        display: ['Outfit', 'sans-serif'],
      },
      animation: {
        'scan': 'scan 2.5s ease-in-out infinite',
        'pulse-subtle': 'pulseSubtle 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
      },
      keyframes: {
        scan: {
          '0%, 100%': { top: '0%' },
          '50%': { top: '95%' },
        },
        pulseSubtle: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.6' },
        },
        glow: {
          '0%': { boxShadow: '0 0 10px rgba(56, 149, 96, 0.2)' },
          '100%': { boxShadow: '0 0 25px rgba(56, 149, 96, 0.6)' },
        }
      }
    },
  },
  plugins: [],
}
