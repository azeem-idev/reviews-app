import type { Config } from 'tailwindcss'
export default {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: { brand: { 600: "#0e2d25", 700: "#0a241e" } },
      borderRadius: { "2xl": "1rem" }
    }
  },
  plugins: []
} satisfies Config
