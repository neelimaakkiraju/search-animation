/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class",
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#FCF5FE", 100: "#F8E7FC", 200: "#F0CEF8", 300: "#E4ABF0", 400: "#D489E4",
          500: "#C06ED3", 600: "#A656B8", 700: "#884598", 800: "#6E397B", 900: "#5A2F64",
        },
        accent: {
          50: "#F3F5FE", 100: "#E4E9FC", 200: "#CAD5F9", 300: "#A6B8F3", 400: "#829AEA",
          500: "#6880DE", 600: "#5468CF", 700: "#4656B2",
        },
        ink: { 950: "#0B0D12", 900: "#0F1218", 800: "#161A22", 700: "#1F242E" },
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "-apple-system", "Segoe UI", "Roboto", "sans-serif"],
        display: ['"Plus Jakarta Sans"', "Inter", "sans-serif"],
      },
      boxShadow: {
        soft: "0 1px 2px rgba(22,26,34,0.04), 0 18px 40px -22px rgba(90,47,100,0.28)",
        lift: "0 30px 70px -30px rgba(90,47,100,0.45)",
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
