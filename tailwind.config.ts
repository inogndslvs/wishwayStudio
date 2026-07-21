import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#1a202c",
        secondary: "#2d3748",
        accent: "#ed8936",
        fuchsia: {
          500: "#ff00ff",
          600: "#ff00ff",
          700: "#ff00ff",
          800: "#ff00ff",
        },
      },
    },
  },
  plugins: [],
};
export default config;
