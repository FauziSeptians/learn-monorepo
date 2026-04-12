/** @type {import('tailwindcss').Config} */
module.exports = {
  theme: {
    extend: {
      colors: {
        primary: "#6366f1",
        "primary-hover": "#4f46e5",
        "text-primary": "#f8fafc",
        "text-secondary": "#94a3b8",
      },
      backgroundImage: {
        "aura-gradient": "linear-gradient(135deg, #0f172a 0%, #1e1b4b 100%)",
      },
      backdropBlur: {
        glass: "12px",
      },
    },
  },
  plugins: [],
};
