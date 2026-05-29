import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './sections/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#0A2A52',
          accent: '#14365F',
          light: '#1a4a7a',
        },
        red: {
          cta: '#D62828',
          soft: '#FBECEC',
          hover: '#B71C1C',
        },
        surface: '#F4F6FA',
        muted: '#5A6577',
      },
      fontFamily: {
        poppins: ['Poppins', 'sans-serif'],
        inter: ['Inter', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      backgroundImage: {
        'gradient-navy': 'linear-gradient(135deg, #0A2A52 0%, #14365F 100%)',
        'gradient-red': 'linear-gradient(135deg, #D62828 0%, #B71C1C 100%)',
        'gradient-hero': 'linear-gradient(135deg, #0A2A52 0%, #14365F 60%, #1a4a7a 100%)',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        }
      },
      boxShadow: {
        'card': '0 4px 24px rgba(10, 42, 82, 0.08)',
        'card-hover': '0 12px 40px rgba(10, 42, 82, 0.16)',
        'red': '0 4px 24px rgba(214, 40, 40, 0.24)',
        'glass': '0 8px 32px rgba(10, 42, 82, 0.12)',
      }
    },
  },
  plugins: [],
}
export default config
