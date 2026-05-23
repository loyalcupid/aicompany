import type { Config } from 'tailwindcss';

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#09111f',
        navy: {
          50: '#f2f6fb',
          100: '#dfe9f6',
          200: '#b8cbe5',
          300: '#90accf',
          400: '#688cb8',
          500: '#4d719f',
          600: '#39577d',
          700: '#253b57',
          800: '#132238',
          900: '#0b1627',
        },
        gold: {
          50: '#fff8e8',
          100: '#fdecc1',
          200: '#f9db8a',
          300: '#f4c552',
          400: '#e8ad20',
          500: '#c28a11',
          600: '#996a0d',
          700: '#704b0d',
        },
      },
      boxShadow: {
        soft: '0 18px 40px rgba(8, 18, 37, 0.08)',
        panel: '0 10px 30px rgba(9, 17, 31, 0.07)',
      },
      backgroundImage: {
        'mesh-light':
          'radial-gradient(circle at top left, rgba(244,197,82,0.16), transparent 28%), radial-gradient(circle at top right, rgba(77,113,159,0.16), transparent 32%), linear-gradient(180deg, rgba(255,255,255,0.98), rgba(244,247,251,0.98))',
      },
    },
  },
  plugins: [],
} satisfies Config;
