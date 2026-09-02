/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
        display: ['Outfit', 'Inter', 'sans-serif'],
      },
      colors: {
        qa: {
          bg: 'rgb(var(--color-qa-bg) / <alpha-value>)',
          card: 'rgb(var(--color-qa-card) / <alpha-value>)',
          panel: 'rgb(var(--color-qa-panel) / <alpha-value>)',
          border: 'rgb(var(--color-qa-border) / <alpha-value>)',
          'panel-border': 'rgb(var(--color-qa-panel-border) / <alpha-value>)',
          pass: '#10b981',
          'pass-glow': '#059669',
          fail: '#ef4444',
          warn: '#f59e0b',
          muted: 'rgb(var(--color-qa-muted) / <alpha-value>)',
          light: 'rgb(var(--color-qa-light) / <alpha-value>)',
          active: 'rgb(var(--color-qa-active) / <alpha-value>)',
        },
        primary: {
          300: '#6ee7b7',
          400: '#34d399',
          500: '#10b981',
          600: '#059669',
        },
        accent: {
          300: '#67e8f9',
          400: '#22d3ee',
          500: '#06b6d4',
        },
        dark: {
          200: '#cbd5e1',
          300: '#94a3b8',
          400: '#64748b',
          500: '#475569',
          600: '#334155',
          900: '#0f172a',
          950: '#020617',
        },
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-out forwards',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'terminal-blink': 'blink 1s step-end infinite',
        'float-soft': 'floatSoft 7s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        blink: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0' },
        },
        floatSoft: {
          '0%, 100%': { transform: 'translate3d(0, 0, 0)' },
          '50%': { transform: 'translate3d(0, -12px, 0)' },
        },
      },
    },
  },
  plugins: [],
}
