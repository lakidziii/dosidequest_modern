/** @type {import('tailwindcss').Config} */
module.exports = {
  // NOTE: Update this to include the paths to all files that contain Nativewind classes.
  content: ["./app/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        primary_light: "#000000",
        secondary_light: "#1e1e1e",

        primary_dark: "#ffffff",
        secondary_dark: "#e3e2e2",
      },
    },
  },
  plugins: [],
}