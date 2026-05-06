/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#1a1a2e",
        "ink-soft": "#3d3d5c",
        "ink-muted": "#8888aa",
        paper: "#f5f4ef",
        accent: "#c8a96e",
        "accent-dark": "#a8893e",
        danger: "#c0392b",
        success: "#1a7a4a",
        border: "#dddbd2",
      },
      fontFamily: {
        sans: ['"DM Sans"', "system-ui", "sans-serif"],
        mono: ['"DM Mono"', "monospace"],
      },
    },
  },
  plugins: [],
}