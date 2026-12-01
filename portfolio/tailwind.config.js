/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        blush: '#f4b8c1',
        rose: '#e8929e',
        'deep-rose': '#c96b7a',
        lavender: '#c9b8e8',
        dusty: '#d4a0a8',
        cream: '#fdf6f0',
        bg: '#fdf4f5',
        'blush-50': '#fef0f2',
        'blush-100': '#fde0e5',
        'rose-50': '#fce9ec',
        'lavender-50': '#f0ecfb',
        'lavender-100': '#e3ddf5',
        gold: '#d4a843',
        'gold-light': '#f5d78a',
      },
      fontFamily: {
        cormorant: ['Cormorant Garamond', 'Georgia', 'serif'],
        dmSans: ['DM Sans', 'system-ui', 'sans-serif'],
        greatVibes: ['Great Vibes', 'cursive'],
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(32px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-14px)' },
        },
        floatSlow: {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%': { transform: 'translateY(-20px) rotate(3deg)' },
        },
        sparkle: {
          '0%, 100%': { opacity: '1', transform: 'scale(1) rotate(0deg)' },
          '25%': { opacity: '0.4', transform: 'scale(1.3) rotate(90deg)' },
          '50%': { opacity: '1', transform: 'scale(0.8) rotate(180deg)' },
          '75%': { opacity: '0.6', transform: 'scale(1.2) rotate(270deg)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% center' },
          '100%': { backgroundPosition: '200% center' },
        },
        slideDown: {
          '0%': { opacity: '0', transform: 'translateY(-10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        pulse2: {
          '0%, 100%': { opacity: '1', transform: 'scale(1)' },
          '50%': { opacity: '0.5', transform: 'scale(1.15)' },
        },
        blob: {
          '0%, 100%': { transform: 'translate(0,0) scale(1)' },
          '33%': { transform: 'translate(30px,-20px) scale(1.1)' },
          '66%': { transform: 'translate(-20px,20px) scale(0.95)' },
        },
        barFill: {
          '0%': { width: '0%' },
          '100%': { width: 'var(--bar-width)' },
        },
        bounce2: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(6px)' },
        },
      },
      animation: {
        fadeUp: 'fadeUp 0.7s ease-out both',
        fadeIn: 'fadeIn 0.6s ease-out both',
        float: 'float 4s ease-in-out infinite',
        floatSlow: 'floatSlow 7s ease-in-out infinite',
        sparkle: 'sparkle 2.5s ease-in-out infinite',
        shimmer: 'shimmer 3s linear infinite',
        slideDown: 'slideDown 0.3s ease-out both',
        pulse2: 'pulse2 2s ease-in-out infinite',
        blob: 'blob 10s ease-in-out infinite',
        barFill: 'barFill 1.4s ease-out forwards',
        bounce2: 'bounce2 1.5s ease-in-out infinite',
      },
      backdropBlur: {
        xs: '2px',
      },
      boxShadow: {
        'pink-sm': '0 2px 12px 0 rgba(228,146,158,0.18)',
        'pink-md': '0 4px 24px 0 rgba(228,146,158,0.28)',
        'pink-lg': '0 8px 40px 0 rgba(228,146,158,0.36)',
        'pink-xl': '0 12px 60px 0 rgba(201,107,122,0.3)',
        'lavender-md': '0 4px 24px 0 rgba(201,184,232,0.3)',
        glow: '0 0 30px 6px rgba(244,184,193,0.4)',
        'card': '0 2px 20px rgba(228,146,158,0.12), 0 1px 4px rgba(201,107,122,0.08)',
      },
      backgroundImage: {
        'gradient-rose': 'linear-gradient(135deg, #f4b8c1 0%, #e8929e 50%, #d4a0a8 100%)',
        'gradient-lavender': 'linear-gradient(135deg, #c9b8e8 0%, #d4a0a8 100%)',
        'gradient-hero': 'linear-gradient(135deg, #fdf4f5 0%, #f9edf5 50%, #f0ecfb 100%)',
        'gradient-text': 'linear-gradient(135deg, #e8929e 0%, #c9b8e8 100%)',
      },
    },
  },
  plugins: [],
}
