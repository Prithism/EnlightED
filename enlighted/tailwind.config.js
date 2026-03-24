/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'bg-light': '#F8FAFC',
        'bg-soft': '#F1F5F9',
        'dark-section': '#020617',
        'text-primary': '#0B0F19',
        'text-secondary': '#64748B',
        'text-muted': '#94A3B8',
        'text-on-dark': '#E2E8F0',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        'standard': '20px',
        'large': '28px',
      },
    },
  },
  plugins: [],
}
