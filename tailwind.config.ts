import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        background: '#1A0716',
        'deep-wine': '#3A0F2C',
        'magenta-purple': '#6D2450',
        'pink-primary': '#F45BB5',
        'pink-accent': '#FF73C5',
      },
      fontFamily: {
        sans: ['var(--font-outfit)', 'system-ui', 'sans-serif'],
        display: ['var(--font-outfit)', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'hero-gradient': 'linear-gradient(180deg, #1A0716 0%, #3A0F2C 45%, #6D2450 100%)',
        'card-gradient': 'linear-gradient(135deg, rgba(58, 15, 44, 0.6) 0%, rgba(109, 36, 80, 0.4) 100%)',
      },
      boxShadow: {
        'pink-glow': '0 0 40px rgba(244, 91, 181, 0.2)',
        'card-hover': '0 20px 40px rgba(0, 0, 0, 0.3), 0 0 30px rgba(244, 91, 181, 0.1)',
      },
      letterSpacing: {
        'cta': '0.08em',
        'heading': '0.05em',
      },
    },
  },
  plugins: [],
}
export default config
