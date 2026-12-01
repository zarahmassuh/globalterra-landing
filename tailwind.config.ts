import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          cyan: '#0094CD',
          'cyan-mid': '#128CBE',
          'cyan-dark': '#0B6B91',
          ice: '#EAF4F9',
          graphite: '#1F2429',
          steel: '#525860',
          border: '#D2DADD',
        },
        surface: {
          base: '#FFFFFF',
          muted: '#F6F8FA',
        },
        mondelez: {
          purple: '#412166',
          crimson: '#CA1A1B',
        },
      },
      fontFamily: {
        display: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 1px 3px 0 rgba(31, 36, 41, 0.06), 0 1px 2px -1px rgba(31, 36, 41, 0.04)',
        elevated: '0 10px 25px -5px rgba(31, 36, 41, 0.08), 0 4px 10px -6px rgba(31, 36, 41, 0.04)',
      },
    },
  },
  plugins: [],
};

export default config;
