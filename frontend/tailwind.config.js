/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        background: "#F5F5F5", // your desired background color
        foreground: "#1F1F1F", // your desired text color
        border: "#E5C6ED", // for border if you need
        ring: "#A78BFA", // for outlines if you need
      },
    },
  },
  plugins: [],
};
