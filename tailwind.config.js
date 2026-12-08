/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  // Scan the current root-level files and any nested folders so Tailwind
  // generates the utility classes used by the app.
  content: ['./index.html', './*.{js,jsx,ts,tsx}', './**/*.{js,jsx,ts,tsx}'],
  theme: { extend: { fontFamily: { sans: ['Nunito', 'system-ui', 'sans-serif'] }, boxShadow: { bloom: '0 10px 30px rgba(139, 92, 246, .10)' } } },
  plugins: [],
};
