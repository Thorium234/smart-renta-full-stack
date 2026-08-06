/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}'
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#0F172A', // Slate 900
          light: '#334155',   // Slate 700
          dark: '#020617',    // Slate 950
        },
        brand: {
          DEFAULT: '#2563EB', // Blue 600
          hover: '#1D4ED8',   // Blue 700
          light: '#DBEAFE',   // Blue 100 
        },
        success: {
          DEFAULT: '#059669', // Emerald 600
          light: '#D1FAE5',   // Emerald 100
        },
        warning: {
          DEFAULT: '#D97706', // Amber 600
          light: '#FEF3C7',   // Amber 100
        },
        danger: {
          DEFAULT: '#DC2626', // Red 600
          light: '#FEE2E2',   // Red 100
        },
        surface: {
          DEFAULT: '#F8FAFC', // Slate 50
          card: '#FFFFFF',
          border: '#E2E8F0',  // Slate 200
        },
        text: {
          primary: '#0F172A',   // Slate 900
          secondary: '#64748B', // Slate 500
          muted: '#94A3B8',     // Slate 400
        }
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui'],
      }
    }
  },
  plugins: []
}
