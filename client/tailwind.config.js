/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,jsx,ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        peach: '#FDE2D8',
        rose: '#F9D5D3',
        cream: '#FFF7F2',
        moss: '#3D6B51',
        sky: '#EAF4FF',
      },
      boxShadow: {
        soft: '0 8px 24px rgba(0,0,0,0.08)'
      },
      borderRadius: {
        xl: '1.25rem'
      }
    },
  },
  darkMode: ['class', '[data-contrast="high"]'],
  plugins: [],
}


