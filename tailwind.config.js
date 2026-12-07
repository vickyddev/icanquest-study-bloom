/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: { extend: { fontFamily: { sans: ['Nunito', 'system-ui', 'sans-serif'] }, boxShadow: { bloom: '0 10px 30px rgba(139, 92, 246, .10)' } } },
  plugins: [],
};
