import colors from 'tailwindcss/colors';

/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'Monaco', 'Consolas', 'monospace'],
      },
      colors: {
        midnight: {
          950: '#0b0c16',
          900: '#101124',
          850: '#161730',
          800: '#1c1e3a',
          750: '#212444',
          700: '#25284e',
          600: '#34386b',
          500: '#484d8f',
        },
        accent: colors.amber,
      },
    },
  },
  plugins: [],
}
