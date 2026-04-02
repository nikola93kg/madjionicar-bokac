import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: '#e67e22',
        'primary-dark': '#d35400',
        dark: '#000000',
        light: '#ffffff',
        'gray-dark': '#343434',
        'gray-medium': '#222f3e',
      },
      fontFamily: {
        amatic: ['Amatic SC', 'cursive'],
        comfortaa: ['Comfortaa', 'cursive'],
        odibee: ['Odibee Sans', 'cursive'],
        hind: ['Hind', 'sans-serif'],
      },
      fontSize: {
        'hero': ['4rem', { lineHeight: '1.2', fontWeight: '700' }],
        'hero-mobile': ['2rem', { lineHeight: '1.2', fontWeight: '700' }],
        'section-title': ['3em', { lineHeight: '1.2' }],
        'section-title-mobile': ['1.5em', { lineHeight: '1.2' }],
      },
      spacing: {
        'section': '100px',
        'section-mobile': '50px',
      },
      transitionDuration: {
        '400': '400ms',
        '600': '600ms',
        '800': '800ms',
      },
      animation: {
        'border': 'border 5s ease-in-out infinite',
        'promenaPozadine': 'promenaPozadine 15s ease-in-out infinite',
        'gradient': 'gradient 15s ease infinite',
      },
      keyframes: {
        border: {
          '0%, 100%': { borderRadius: '60% 30% 70% 30%' },
          '50%': { borderRadius: '30% 60% 30% 70%' },
        },
        promenaPozadine: {
          '0%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
          '100%': { backgroundPosition: '0% 50%' },
        },
        gradient: {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
      },
      backgroundSize: {
        '400': '400% 400%',
      },
      maxWidth: {
        'container': '1200px',
      },
    },
  },
  plugins: [],
}

export default config
