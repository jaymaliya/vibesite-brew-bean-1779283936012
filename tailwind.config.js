/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
    "./hooks/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary:   "#705731",
        secondary: "#45664a",
        accent:    "#4a5c74",
        surface:   "#fff8f4",
        muted:     "#4e453b",
        bg:        "#fff8f4",
      },
      fontFamily: {
        heading: ["Playfair Display", "Georgia", "serif"],
        body:    ["Merriweather", "Georgia", "serif"],
      },
      borderRadius: {
        brand:  "0.5rem",
        button: "0.25rem",
        input:  "0.25rem",
      },
      boxShadow: {
        brand:  "0 2px 8px rgba(0,0,0,0.06), 0 8px 20px rgba(0,0,0,0.08)",
        hover:  "0 4px 16px rgba(0,0,0,0.08), 0 16px 40px rgba(0,0,0,0.12)",
        button: "0 4px 16px rgba(0,0,0,0.08), 0 16px 40px rgba(0,0,0,0.12)",
        toast:  "0 8px 24px rgba(0,0,0,0.18)",
      },
      transitionTimingFunction: {
        smooth: "cubic-bezier(0.4, 0, 0.2, 1)",
      },
      transitionDuration: {
        250: "250ms",
        350: "350ms",
        450: "450ms",
      },
      animation: {
        "page-fade":    "pageFade 0.45s cubic-bezier(0.4,0,0.2,1) both",
        "slide-in-right": "slideInRight 0.35s cubic-bezier(0.4,0,0.2,1) both",
        "slide-in-up":  "slideInUp 0.4s cubic-bezier(0.4,0,0.2,1) both",
        shimmer:        "shimmer 1.5s infinite",
        "spin-slow":    "spinSlow 3s linear infinite",
        "pulse-soft":   "pulseSoft 2s ease-in-out infinite",
      },
      keyframes: {
        pageFade: {
          from: { opacity: "0" },
          to:   { opacity: "1" },
        },
        slideInRight: {
          from: { opacity: "0", transform: "translateX(60px)" },
          to:   { opacity: "1", transform: "translateX(0)"    },
        },
        slideInUp: {
          from: { opacity: "0", transform: "translateY(20px)" },
          to:   { opacity: "1", transform: "translateY(0)"    },
        },
        shimmer: {
          "0%":   { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition:  "200% 0" },
        },
        spinSlow: {
          from: { transform: "rotate(0deg)"   },
          to:   { transform: "rotate(360deg)" },
        },
        pulseSoft: {
          "0%, 100%": { opacity: "1"   },
          "50%":      { opacity: "0.6" },
        },
      },
      spacing: {
        18: "4.5rem",
        22: "5.5rem",
        30: "7.5rem",
      },
      maxWidth: {
        "8xl": "88rem",
        "9xl": "96rem",
      },
      zIndex: {
        60:  "60",
        70:  "70",
        80:  "80",
        90:  "90",
        100: "100",
      },
      backgroundImage: {
        "grain-texture":
          "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.04'/%3E%3C/svg%3E\")",
      },
    },
  },
  plugins: [],
};