/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        paper: {
          DEFAULT: '#F4F0EC', // Jamie Windell warm linen
          card: '#FFFFFF',
          subtle: '#ECE7E1',
          muted: '#E4DFD8',
          dark: '#1F1C1B', // Rich espresso
          darker: '#161413',
        },
        ink: {
          DEFAULT: '#252122', // Primary dark ink
          secondary: '#5A5553',
          muted: '#76716E',
          subtle: '#9C9794',
        },
        kotlin: {
          purple: '#7F52FF',
          violet: '#C711E1',
          orange: '#FF6E00',
          dark: '#1B152B',
        },
        accent: {
          sky: '#91CEEF',
          blue: '#3B82F6',
          emerald: '#10B981',
        }
      },
      fontFamily: {
        sans: ['"Inter Tight"', 'Inter', 'system-ui', 'sans-serif'],
        tight: ['"Inter Tight"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      borderRadius: {
        'pill': '9999px',
        'card': '28px',
        'panel': '32px',
      },
      animation: {
        'marquee': 'marquee 30s linear infinite',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        }
      }
    },
  },
  plugins: [],
}
