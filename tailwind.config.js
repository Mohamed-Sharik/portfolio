/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: '#B8894A',
        'primary-dark': '#9C7139',
        'primary-light': '#D1A66B',
        ink: {
          950: '#05070a',
          900: '#0D1117',
          850: '#111722',
          800: '#161d2b',
          700: '#1f2838',
          600: '#2c3749',
        },
        paper: {
          50: '#FBF9F4',
          100: '#F7F4EE',
          200: '#EFE9DD',
          300: '#E2D9C6',
        },
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['Fraunces', 'serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      animation: {
        'fade-up': 'fade-up 0.8s cubic-bezier(0.16,1,0.3,1) forwards',
        'draw-line': 'draw-line 1.2s cubic-bezier(0.65,0,0.35,1) forwards',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: 0, transform: 'translateY(28px)' },
          '100%': { opacity: 1, transform: 'translateY(0)' },
        },
        'draw-line': {
          '0%': { transform: 'scaleX(0)' },
          '100%': { transform: 'scaleX(1)' },
        },
      },
    },
  },
  plugins: [],
}
