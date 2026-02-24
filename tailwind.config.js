// tailwind.config.js
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        "orange-accent": "#F77D36",
      },
    },
  },
  safelist: [
    "bg-orange-accent",
    "text-orange-accent",
    "hover:bg-orange-accent",
    "hover:text-orange-accent",
  ],
  plugins: [],
};