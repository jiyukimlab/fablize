import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: "#EDE4D0",
        "cream-2": "#E3D7BD",
        ink: "#2B2416",
        wood: "#7A5A38",
        "wood-dark": "#5A3E22",
        "wood-edge": "#9A784E",
      },
      fontFamily: {
        pixel: ["Galmuri11", "monospace"],
        "pixel-bold": ["Galmuri11-Bold", "Galmuri11", "monospace"],
        arcade: ['"Press Start 2P"', "Galmuri11", "monospace"],
      },
    },
  },
  plugins: [],
};

export default config;
