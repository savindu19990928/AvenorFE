export default {content: [
  './index.html',
  './src/**/*.{js,ts,jsx,tsx}'
],
  theme: {
    extend: {
      colors: {
        navy: {
          50: '#EEF1F8',
          100: '#D6DDEE',
          200: '#AEBAD8',
          300: '#7C8DBB',
          400: '#4A5F98',
          500: '#253C75',
          600: '#172C5C',
          700: '#0F2048',
          800: '#0A1A3C',
          900: '#071430',
          950: '#040B1E',
        },
        gold: {
          50: '#FDF9F0',
          100: '#FAF0DA',
          200: '#F5E0B2',
          300: '#F2CF8E',
          400: '#EFC77E',
          500: '#DFAC5C',
          600: '#C68F40',
          700: '#A07032',
          800: '#78532A',
          900: '#4F3721',
        },
        cream: {
          DEFAULT: '#F8F6F1',
          dark: '#EDE9E0',
        },
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        brand: '0.28em',
      },
      maxWidth: {
        container: '1240px',
      },
      boxShadow: {
        panel: '0 24px 60px -32px rgba(4, 11, 30, 0.45)',
        lift: '0 18px 40px -24px rgba(4, 11, 30, 0.55)',
      },
      transitionTimingFunction: {
        brand: 'cubic-bezier(0.23, 1, 0.32, 1)',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(12px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        'fade-up': 'fade-up 260ms cubic-bezier(0.23, 1, 0.32, 1) both',
      },
    },
  },
}
