/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./resources/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#1fb3b3',
        secondary: '#2d5a5a',
        accent: '#ff6b6b',
      },
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
  ],
}
