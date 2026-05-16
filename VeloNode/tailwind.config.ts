import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}'
  ],
  theme: {
    extend: {
      boxShadow: {
        glow: '0 0 40px rgba(0,240,255,0.12)',
        soft: '0 20px 60px rgba(0,0,0,0.35)'
      },
      colors: {
        surface: 'rgba(255,255,255,0.06)',
        panel: 'rgba(255,255,255,0.08)',
        cyan: '#00F0FF',
        neon: '#00FF85',
        gold: '#FFD166',
        violet: '#7C5CFF'
      },
      backgroundImage: {
        'hero-gradient': 'radial-gradient(circle at top, rgba(0,240,255,0.16), transparent 38%), radial-gradient(circle at 20% 20%, rgba(124,92,255,0.14), transparent 25%), radial-gradient(circle at 85% 10%, rgba(255,209,102,0.08), transparent 22%)'
      },
      animation: {
        shimmer: 'shimmer 1.8s infinite',
        float: 'float 6s ease-in-out infinite'
      },
      keyframes: {
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' }
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' }
        }
      }
    }
  },
  plugins: [require('@tailwindcss/typography')]
};

export default config;
