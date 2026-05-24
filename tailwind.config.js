



export default {
  content: [
  './index.html',
  './src/**/*.{js,ts,jsx,tsx}'
],
  theme: {
    extend: {
      colors: {
        aura: {
          black: '#06060A',
          dark: '#0A0A0F',
          gray: '#1A1A24',
          pearl: '#F2EFE9',
          amber: '#E8A87C',
          indigo: '#3D2C5F',
          glow: 'rgba(232, 168, 124, 0.15)'
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        serif: ['"Instrument Serif"', 'serif'],
        // Aliases pointing back to the original two-font system
        display: ['"Instrument Serif"', 'serif'],
        grotesque: ['Inter', 'sans-serif'],
        quote: ['"Instrument Serif"', 'serif'],
      },
      transitionTimingFunction: {
        'cinematic': 'cubic-bezier(0.16, 1, 0.3, 1)',
      }
    },
  },
  plugins: [],
}



