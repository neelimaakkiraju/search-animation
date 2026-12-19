/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class",
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#EFFAFB", 100: "#D7F2F4", 200: "#AFE4E8", 300: "#7FD1D7", 400: "#4DBAC3",
          500: "#2AA3AE", 600: "#1F8A95", 700: "#1A6F78", 800: "#195A62", 900: "#174A51",
        },
        accent: {
          50: "#F2F5FE", 100: "#E2E9FC", 200: "#C8D5F9", 300: "#A1B8F3", 400: "#7A97EA",
          500: "#5D7BDE", 600: "#4B62CF", 700: "#3F50B3",
        },
        ink: { 950: "#060E11", 900: "#0A1519", 800: "#0F1E24", 700: "#15282F" },
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "-apple-system", "Segoe UI", "Roboto", "sans-serif"],
        display: ['"Plus Jakarta Sans"', "Inter", "sans-serif"],
      },
      boxShadow: {
        soft: "0 1px 2px rgba(15,30,36,0.04), 0 18px 40px -22px rgba(23,74,81,0.28)",
        lift: "0 30px 70px -30px rgba(23,74,81,0.45)",
      },
      keyframes: {
        drift: { "0%,100%": { transform: "translate(0,0) scale(1)" }, "50%": { transform: "translate(40px,30px) scale(1.08)" } },
        "fade-up": { from: { opacity: 0, transform: "translateY(12px)" }, to: { opacity: 1, transform: "none" } },
      },
      animation: {
        drift: "drift 18s ease-in-out infinite",
        "fade-up": "fade-up 0.6s cubic-bezier(0.22,1,0.36,1) both",
      },
    },
  },
  plugins: [],
};
