// /** @type {import('tailwindcss').Config} */
// export default {
//   content: [
//     "./index.html",
//     "./src/**/*.{js,ts,jsx,tsx}",
//   ],
//   darkMode: 'class',
//   theme: {
//     extend: {
//       colors: {
//         primary: {
//           50: '#f5f3ff',
//           100: '#ede9fe',
//           500: '#8b5cf6',
//           600: '#7c3aed',
//           700: '#6d28d9',
//         },
//       },
//     },
//   },
//   plugins: [],
// }



/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#f5f3ff',
          100: '#ede9fe',
          500: '#8b5cf6',
          600: '#7c3aed',
          700: '#6d28d9',
        },
        light: {
          background: '#ffffff',
          card: '#f8fafc',
          text: '#1e293b',
          subtext: '#64748b'
        },
        dark: {
          background: '#0f172a',
          card: '#1e293b',
          text: '#f1f5f9',
          subtext: '#94a3b8'
        }
      },
    },
  },
  plugins: [],
}