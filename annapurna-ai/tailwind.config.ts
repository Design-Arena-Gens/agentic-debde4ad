import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/features/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        sand: "#F5F0E6",
        clay: "#D1B38F",
        sage: "#6E8F6B",
        forest: "#2F4F3A",
        turmeric: "#E0A024",
      },
      fontFamily: {
        display: ["'Playfair Display'", "serif"],
        body: ["'Inter'", "sans-serif"],
      },
      boxShadow: {
        card: "0 15px 35px rgba(47, 79, 58, 0.12)",
      },
      backgroundImage: {
        "ayurveda-texture":
          "radial-gradient(circle at 0% 0%, rgba(47, 79, 58, 0.18), transparent 40%), radial-gradient(circle at 100% 0%, rgba(224, 160, 36, 0.15), transparent 45%)",
      },
    },
  },
  plugins: [],
};

export default config;
