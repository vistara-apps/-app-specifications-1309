/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: 'hsl(240, 10%, 4%)',
        base: 'hsl(221, 83%, 53%)',
        accent: 'hsl(221, 83%, 63%)',
        danger: 'hsl(0, 79%, 63%)',
        primary: 'hsl(221, 83%, 53%)',
        success: 'hsl(142, 76%, 42%)',
        surface: 'hsl(240, 10%, 8%)',
        warning: 'hsl(38, 92%, 50%)',
        'base-light': 'hsl(221, 83%, 63%)',
        'text-primary': 'hsl(0, 0%, 95%)',
        'text-secondary': 'hsl(240, 5%, 65%)',
      },
      borderRadius: {
        'lg': '16px',
        'md': '10px',
        'sm': '6px',
      },
      boxShadow: {
        'card': '0 8px 24px hsla(221, 83%, 53%, 0.12)',
        'glow': '0 0 15px hsla(221, 83%, 63%, 0.4)',
      },
      spacing: {
        'xs': '4px',
        'sm': '8px',
        'md': '16px',
        'lg': '24px',
        'xl': '32px',
        '2xl': '48px',
      },
      fontFamily: {
        'inter': ['Inter', 'sans-serif'],
      },
      fontSize: {
        'display': ['2.25rem', { lineHeight: '2.5rem', fontWeight: '600' }],
        'h1': ['1.875rem', { lineHeight: '2.25rem', fontWeight: '700' }],
        'h2': ['1.5rem', { lineHeight: '2rem', fontWeight: '600' }],
      },
      animation: {
        'fade-in': 'fadeIn 250ms cubic-bezier(0.22,1,0.36,1)',
        'slide-up': 'slideUp 250ms cubic-bezier(0.22,1,0.36,1)',
        'glow': 'glow 2s ease-in-out infinite alternate',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        glow: {
          '0%': { boxShadow: '0 0 15px hsla(221, 83%, 63%, 0.4)' },
          '100%': { boxShadow: '0 0 25px hsla(221, 83%, 63%, 0.6)' },
        },
      },
    },
  },
  plugins: [],
}