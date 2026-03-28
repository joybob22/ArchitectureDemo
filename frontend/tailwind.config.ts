import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ink: "#050816",
        mist: "#e2e8f0",
        glow: "#34d399"
      },
      boxShadow: {
        panel: "0 30px 60px -25px rgba(15, 23, 42, 0.75)"
      }
    }
  },
  plugins: []
};

export default config;
