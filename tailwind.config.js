/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Site palette: LG-style red (primary), charcoal (accent), neutral greys.
        // The whole site uses `sky-*` for primary, `amber-*` for accent and `stone-*`
        // for greys, so changing these scales re-themes every page.
        sky: {
          50: '#FDF3F6',
          100: '#FAE3EA',
          200: '#F5C7D4',
          300: '#EC9DB3',
          400: '#E06F8F',
          500: '#D13D69',
          600: '#BD1A4C',
          700: '#A50034', // LG red: main buttons, links
          800: '#8A002B',
          900: '#6E0022',
          950: '#45001A',
        },
        amber: {
          50: '#F6F6F6',
          100: '#EBEBEB',
          200: '#D6D6D6',
          300: '#B3B3B3',
          400: '#8A8A8A',
          500: '#6B6B6B',
          600: '#4D4D4D',
          700: '#2E2E2E', // charcoal: accent text, secondary buttons
          800: '#1F1F1F',
          900: '#141414',
          950: '#0A0A0A',
        },
        stone: {
          50: '#FAFAFA',
          100: '#F5F5F5',
          200: '#E5E5E5',
          300: '#D4D4D4',
          400: '#A3A3A3',
          500: '#737373',
          600: '#525252',
          700: '#404040',
          800: '#262626',
          900: '#171717',
          950: '#0A0A0A',
        },
        brand: {
          bg: "#FFFFFF",
          bgSecondary: "#F6F6F6",
          bgMuted: "#F0F0F0",
          card: "#FFFFFF",
          border: "#E5E5E5",
          text: "#171717",
          textMuted: "#525252",
          amber: "#2E2E2E",
          gold: "#1F1F1F",
          orange: "#2E2E2E",
          blue: "#A50034",
          royal: "#8A002B",
          sky: "#FAE3EA",
          green: "#059669",
        },
      },
      fontFamily: {
        sans: ["var(--font-outfit)", "system-ui", "sans-serif"],
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 6s ease-in-out infinite',
        'spin-slow': 'spin 30s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      }
    },
  },
  plugins: [],
};
