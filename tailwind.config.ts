import type { Config } from "tailwindcss";

const themed = (name: string) => `rgb(var(--${name}) / <alpha-value>)`;

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Fixed brand palette
        forest: "#183C2E",
        moss: "#315B43",
        beige: "#E9E3D4",
        offwhite: "#FAF9F5",
        charcoal: "#252D29",
        olive: "#1B211E",
        lime: "#C6F432",
        sand: "#D9CDAE",
        // Theme-aware colours (values come from the .t-* classes in globals.css)
        bg: themed("bg"),
        fg: themed("fg"),
        card: themed("card"),
        accent: themed("accent"),
        onaccent: themed("on-accent"),
      },
      fontFamily: {
        serif: ["var(--font-serif)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      maxWidth: {
        site: "1280px",
      },
      keyframes: {
        drift: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
        scrollcue: {
          "0%": { transform: "translateY(-100%)" },
          "100%": { transform: "translateY(100%)" },
        },
      },
      animation: {
        drift: "drift 9s ease-in-out infinite",
        scrollcue: "scrollcue 2.2s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
