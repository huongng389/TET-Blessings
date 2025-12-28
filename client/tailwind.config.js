/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        tet: {
          red: '#DC143C',
          gold: '#FFD700',
          lightGold: '#FFF8DC',
          peach: '#FFDAB9',
          darkRed: '#8B0000',
          cream: '#FFF5E6',
        }
      },
      fontFamily: {
        vietnamese: ['Noto Serif', 'serif'],
        calligraphy: ['Ma Shan Zheng', 'cursive'],
      },
      backgroundImage: {
        'watercolor': "url('/watercolor-bg.jpg')",
        'gradient-tet': 'linear-gradient(135deg, #FFF5E6 0%, #FFDAB9 50%, #FFE4E1 100%)',
      },
      animation: {
        'float': 'float 3s ease-in-out infinite',
        'petal-fall': 'petalFall 4s ease-in-out forwards',
        'shake': 'shake 0.5s ease-in-out',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        petalFall: {
          '0%': { 
            transform: 'translateY(0) rotate(0deg)',
            opacity: '1'
          },
          '100%': { 
            transform: 'translateY(100vh) rotate(360deg)',
            opacity: '0'
          }
        },
        shake: {
          '0%, 100%': { transform: 'translateX(0)' },
          '25%': { transform: 'translateX(-10px)' },
          '75%': { transform: 'translateX(10px)' },
        }
      }
    },
  },
  plugins: [],
}
