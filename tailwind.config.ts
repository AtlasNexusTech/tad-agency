
import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        forest: {
          50: "#f2f7f4",
          100: "#dff0e5", 
          500: "#2d5856",
          700: "#1a3b3a",
          900: "#0d2423",
        },
        sand: {
          50: "#fdf9f3",
          100: "#faf0e0",
          300: "#e8d5b7",
          500: "#c4a97d",
        },
        ocean: {
          400: "#5b9bd5",
          700: "#2e5a88",
        }
      },
      fontFamily: {
        display: ["Georgia", "serif"],
        body: ["Inter", "system-ui", "sans-serif"],
      }
    },
  },
  plugins: [],
};
export default config;
