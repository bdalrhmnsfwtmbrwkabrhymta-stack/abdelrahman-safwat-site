import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#0a0f1a',
        surface: '#111827',
        line: '#1f2937',
        brand: '#2f6bff',
        accent: '#7c3aed',
        muted: '#94a3b8',
      },
      fontFamily: { sans: ['Alexandria', 'system-ui', 'sans-serif'] },
      maxWidth: { prose: '46rem' },
      boxShadow: { glow: '0 0 80px -20px rgba(47,107,255,0.45)' },
    },
  },
  plugins: [],
};
export default config;
