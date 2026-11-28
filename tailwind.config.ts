import type { Config } from "tailwindcss";

const {
  default: flattenColorPalette,
} = require("tailwindcss/lib/util/flattenColorPalette");

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      fontFamily: {
        sans: ['"DM Sans"', "Inter", "system-ui", "-apple-system", "sans-serif"],
        display: ['"DM Sans"', "Inter", "sans-serif"],
        heading: ['"DM Sans"', "sans-serif"],
      },
      colors: {
        obsidian: {
          DEFAULT: "#0a0a0a",
          50: "#161616",
          100: "#141414",
          200: "#111111",
          300: "#0e0e0e",
          400: "#0a0a0a",
        },
        emerald: {
          spotify: "#1DB954",
          glow: "#1ed760",
          dim: "rgba(29, 185, 84, 0.15)",
        },
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic":
          "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
      },
    },
  },
  plugins: [require("daisyui"), addVariablesForColors],
  daisyui: {
    themes: [
      {
        forest: {
          ...require("daisyui/src/theming/themes")["forest"],
          primary: "#1DB954",
          "primary-content": "#ffffff",
          "base-100": "#0a0a0a",
          "base-200": "#111111",
          "base-300": "#161616",
          "base-content": "#EDEDED",
          neutral: "#141414",
          "neutral-content": "#EDEDED",
        },
      },
    ],
  },
};

function addVariablesForColors({ addBase, theme }: any) {
  let allColors = flattenColorPalette(theme("colors"));
  let newVars = Object.fromEntries(
    Object.entries(allColors).map(([key, val]) => [`--${key}`, val])
  );

  addBase({
    ":root": newVars,
  });
}

export default config;
