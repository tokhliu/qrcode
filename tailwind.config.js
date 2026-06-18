/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        mono: ['IBM Plex Mono', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'Consolas', 'monospace'],
        sans: ['IBM Plex Sans', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'sans-serif'],
      },
      colors: {
        bg: '#0a0b0d',
        'bg-2': '#101216',
        panel: '#14171c',
        'panel-2': '#181c22',
        line: '#262b33',
        'line-soft': '#1c2026',
        ink: '#e8e6df',
        'ink-dim': '#8a8f99',
        'ink-faint': '#565b65',
        amber: { DEFAULT: '#ffb24d', hi: '#ffd08a' },
        green: '#7fd6a3',
        danger: '#ff7a6b',
      },
    },
  },
  plugins: [],
};
