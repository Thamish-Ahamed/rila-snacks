/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        charcoal: '#faf7f2',
        ember: '#f08a24',
        saffron: '#f4c26b',
        honey: '#f3ece3',
        cream: '#2f2418',
        glow: '#f4c26b',
        ash: '#f3ece3',
        border: '#ead8be',
      },

      boxShadow: {
        glow: '0 14px 30px rgba(47, 36, 24, 0.08)',
      },

      backgroundImage: {
        heroPattern: `
          radial-gradient(circle at top,
          rgba(248,213,140,0.25),
          transparent 35%),

          radial-gradient(circle at 80% 20%,
          rgba(240,138,36,0.18),
          transparent 22%)
        `,

        traditionalPattern: `
          url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120' viewBox='0 0 120 120'%3E%3Cg fill='none' stroke='%23eadcc8' stroke-width='1'%3E%3Ccircle cx='60' cy='60' r='42'/%3E%3Ccircle cx='60' cy='60' r='24'/%3E%3Cpath d='M60 18 L60 102'/%3E%3Cpath d='M18 60 L102 60'/%3E%3C/g%3E%3C/svg%3E")
        `,
      },

      animation: {
        float: 'float 6s ease-in-out infinite',
        pulseSlow: 'pulse 2.5s ease-in-out infinite',
      },

      keyframes: {
        float: {
          '0%,100%': {
            transform: 'translateY(0px)',
          },
          '50%': {
            transform: 'translateY(-12px)',
          },
        },
      },
    },
  },
  plugins: [],
};