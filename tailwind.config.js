/** @type {import('tailwindcss').Config} */
const config = {
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
    "./lib/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        crimson: "var(--crimson)",
        crimsonDark: "var(--crimson-dark)",
        glass: "var(--glass)",
        borderSoft: "var(--border-soft)",
      },
      boxShadow: {
        crimson: "0 0 40px rgba(220, 38, 38, 0.35)",
        glass: "0 20px 80px rgba(0, 0, 0, 0.45)",
      },
      backgroundImage: {
        "radial-crimson":
          "radial-gradient(circle at center, rgba(220,38,38,0.25), transparent 45%)",
        "premium-gradient":
          "linear-gradient(135deg, #050505 0%, #111111 50%, #1a0505 100%)",
      },
    },
  },
  plugins: [],
};

export default config;