/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        display: ['"Syne"', 'system-ui', 'sans-serif'],
        body: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      colors: {
        void: '#050508',
        glass: 'rgba(15, 18, 28, 0.65)',
        cyanGlow: '#22D3EE',
        indigoGlow: '#818CF8',
      },
      boxShadow: {
        'glass-dark': '0 20px 50px rgba(0, 0, 0, 0.55), inset 0 1px 0 rgba(255, 255, 255, 0.08)',
        'glow-cyan': '0 0 35px rgba(34, 211, 238, 0.22)',
      },
    },
  },
  plugins: [],
};
