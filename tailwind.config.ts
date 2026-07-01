import type { Config } from 'tailwindcss';

export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: [
          'Inter',
          'ui-sans-serif',
          'system-ui',
          'BlinkMacSystemFont',
          'Segoe UI',
          'sans-serif',
        ],
      },
      boxShadow: {
        soft: '0 18px 70px rgba(15, 23, 42, 0.10)',
        glow: '0 0 0 1px rgba(255, 255, 255, 0.08), 0 24px 80px rgba(59, 130, 246, 0.18)',
      },
    },
  },
  plugins: [],
} satisfies Config;
